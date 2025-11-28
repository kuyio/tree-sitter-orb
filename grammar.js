module.exports = grammar({
  name: 'orb',

  rules: {
    fragment: $ => repeat($._node),

    _node: $ => choice(
      $.tag,
      $.component,
      $.text,
      $.printing_expression,
      $.non_printing_expression,
      $.block,
      $.comment,
    ),

    tag: $ => choice(
      seq(
        $.start_tag,
        repeat($._node),
        $.end_tag
      ),
      $.self_closing_tag
    ),

    component: $ => choice(
      seq(
        $.start_component,
        repeat($._node),
        $.end_component
      ),
      $.self_closing_component,
      seq(
        $.start_markdown,
        $.text,
        $.end_markdown
      )
    ),

    block: $ => seq(
      $.start_block,
      repeat($._node),
      $.end_block
    ),

    start_markdown: $ => seq(
      '<',
      alias('#Markdown', $.component_name),
      repeat(
        choice(
          $.attribute,
          $.expression,
          $.directive
        )
      ),
      '>'
    ),

    end_markdown: $ => seq(
      '</',
      alias('#Markdown', $.component_name),
      '>'
    ),

    start_tag: $ => seq(
      '<',
      $.tag_name,
      repeat(
        choice(
          $.attribute,
          $.expression,
          $.directive
        )
      ),
      '>'
    ),

    end_tag: $ => seq(
      '</',
      $.tag_name,
      '>'
    ),

    self_closing_tag: $ => seq(
      '<',
      $.tag_name,
      repeat(
        choice(
          $.attribute,
          $.expression,
          $.directive
        )
      ),
      '/>'
    ),

    start_component: $ => seq(
      '<',
      $.component_name,
      repeat(
        choice(
          $.attribute,
          $.expression,
          $.directive
        )
      ),
      '>'
    ),

    end_component: $ => seq(
      '</',
      $.component_name,
      '>'
    ),

    self_closing_component: $ => seq(
      '<',
      $.component_name,
      repeat(
        choice(
          $.attribute,
          $.expression,
          $.directive
        )
      ),
      '/>'
    ),

    // {% ... %} non-printing block expression
    non_printing_expression: $ => seq(
      '{%',
      optional($.non_printing_expression_value),
      '%}'
    ),

    // Value inside {% ... %}: any Ruby code (text + balanced {}), but no nested {% %}
    non_printing_expression_value: $ => repeat1(
      choice(
        /[^{}%]+/,   // any text that’s not {, }, or %
        seq('{', $.non_printing_expression_value, '}')
      )
    ),

    // {{ ... }} printing block expression
    printing_expression: $ => seq(
      '{{',
      $.printing_expression_value,
      '}}'
    ),

    // Value inside {{ ... }}: any Ruby code (text + balanced {}), but no nested {{ }}
    // Prevents {{ ... {{ ... }} ... }}
    printing_expression_value: $ => seq(
      $._expression_chunks
    ),

    // { ... } expression (for attributes/directives)
    expression: $ => seq(
      '{',
      optional(
        choice(
          '=',
          '...',
          '^'
        )
      ),
      $.expression_value,
      '}'
    ),

    expression_value: $ => seq(
      $._expression_chunks
    ),

    _expression_chunks: $ => repeat1(
      choice(
        token(/[^{}]+/),            // any text except braces (tokenized so it stays opaque)
        seq('{', $._expression_chunks, '}')  // allow nested balanced braces
      )
    ),

    comment: $ => choice(
      $._public_comment,
      $._private_comment,
    ),

    _public_comment: $ => seq(
      '<!--',
      alias(
        choice(
          repeat1(/[^-]+|-/),
          $._public_comment
        ),
        'comment'
      ),
      '-->'
    ),

    _private_comment: $ => seq(
      '{!--',
      alias(
        choice(
          repeat1(
            /[^-]+|-/
          ),
          $._private_comment
        ),
        'comment'
      ),
      '--}'
    ),

    block: $ => seq(
      $.start_block,
      repeat(
        choice(
          $.subblock,
          $._node
        )
      ),
      $.end_block
    ),

    start_block: $ => seq(
      '{#',
      $.block_name,
      optional($.expression_value),
      '}',
    ),

    block_name: $ => choice(
      'if',
      'unless',
      'for',
      'case',
    ),

    end_block: $ => seq(
      '{/',
      $.block_name,
      '}',
    ),

    subblock: $ => seq(
      '{#',
      $.subblock_name,
      optional($.expression_value),
      '}',
    ),

    subblock_name: $ => choice(
      'else',
      'elseif',
      'match'
    ),

    attribute: $ => seq(
      $.attribute_name,
      optional(
        seq(
          '=',
          choice(
            $.quoted_attribute_value,
            $.attribute_value,
            $.expression
          )
        )
      )
    ),

    directive: $ => seq(
      ':',
      $.directive_name,
      '=',
      choice(
        $.attribute_value,
        $.quoted_attribute_value,
        $.expression
      )
    ),

    quoted_attribute_value: $ => choice(
      seq(
        "'",
        optional(alias(/[^']+/, $.attribute_value)),
        "'"
      ),
      seq(
        '"',
        optional(alias(/[^"]+/, $.attribute_value)),
        '"'
      )
    ),

    attribute_value: $ => /[^<>{}"'=\s]+/,

    tag_name: $ => /[a-z]+[^<>{}!"'/=\s]*/,

    component_name: $ => /[A-Z#:]+[^\-<>{}!"'/=\s]*/,

    attribute_name: $ => /[^<>{}"'/=\s:]+/,

    directive_name: $ => choice(
      "if",
      "for",
    ),

    text: $ => /[^<>{}\s]([^<>{}]*[^<>{}\s])?/,
  }
})