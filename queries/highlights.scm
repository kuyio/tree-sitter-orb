; =========================
; Tags & Components
; =========================

((tag_name) @tag)
((component_name) @tag)

((start_tag "<") @punctuation.bracket)
((start_tag ">") @punctuation.bracket)
((end_tag "</") @punctuation.bracket)
((end_tag ">") @punctuation.bracket)
((self_closing_tag "<") @punctuation.bracket)
((self_closing_tag "/>") @punctuation.bracket)

((start_component "<") @punctuation.bracket)
((start_component ">") @punctuation.bracket)
((end_component "</") @punctuation.bracket)
((end_component ">") @punctuation.bracket)
((self_closing_component "<") @punctuation.bracket)
((self_closing_component "/>") @punctuation.bracket)

((start_markdown "<") @punctuation.bracket)
((start_markdown ">") @punctuation.bracket)
((end_markdown "</") @punctuation.bracket)
((end_markdown ">") @punctuation.bracket)

; =========================
; Attributes
; =========================

((attribute (attribute_name) @attribute))
((attribute "=") @punctuation.delimiter)

; Unquoted attribute values
((attribute_value) @string)

; Quoted attribute values
((quoted_attribute_value) @string)
((quoted_attribute_value (attribute_value) @string))

; Directives like :if=, :for=, :on-click=
((directive ":" ) @punctuation.special)
((directive (directive_name) @attribute.builtin))
((directive "=") @punctuation.delimiter)

; Expressions used as attribute values are handled in the expression section.

; =========================
; Expressions { = | ... | ^ } <expr>
; =========================

((expression "{") @punctuation.bracket)
((expression "}") @punctuation.bracket)
((expression (expression_value) @embedded))

; Nested expression bodies (recursive)
((expression_value) @embedded)

; =========================
; Blocks and Subblocks
; =========================

; Start block: {#if ...}
((start_block "{#") @punctuation.special)
((start_block "}") @punctuation.bracket)
((start_block (block_name) @keyword.control))

; End block: {/if}
((end_block "{/") @punctuation.special)
((end_block "}") @punctuation.bracket)
((end_block (block_name) @keyword.control))

; Subblocks: {#else}, {#elseif}, {#match}
((subblock "{#") @punctuation.special)
((subblock "}") @punctuation.bracket)
((subblock (subblock_name) @keyword.control))

; Expressions immediately following block/subblock heads
((start_block (expression_value) @embedded))
((subblock (expression_value) @embedded))

; =========================
; Comments
; =========================

; Public HTML comments <!-- ... -->
;(( _public_comment ) @comment)
;(( _public_comment "<!--") @punctuation.delimiter)
;(( _public_comment "-->") @punctuation.delimiter)

; Private ORB comments {!-- ... --}
;(( _private_comment ) @comment)
;(( _private_comment "{!--") @punctuation.delimiter)
;(( _private_comment "--}") @punctuation.delimiter)

; Inner comment content alias
((comment) @comment)

; =========================
; Text
; =========================

((text) @text)