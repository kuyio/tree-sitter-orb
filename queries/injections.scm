; =========================
; Ruby injections for ORB
; =========================

; { (= | ... | ^)? <expression_value> }
; Inject Ruby into any expression_value
((expression (expression_value) @injection.content)
 (#set! injection.language "ruby"))

; Inject Ruby into any printing expression
((printing_expression (printing_expression_value) @injection.content)
 (#set! injection.language "ruby"))

; Inject Ruby into any non-printing expression
((non_printing_expression (non_printing_expression_value) @injection.content)
 (#set! injection.language "ruby"))

; {#if <expression_value> }
; {#unless <expression_value> }
; {#for <expression_value> }
; {#case <expression_value> }
((start_block (expression_value) @injection.content)
 (#set! injection.language "ruby"))

; {#else <expression_value> }
; {#elseif <expression_value> }
; {#match <expression_value> }
((subblock (expression_value) @injection.content)
 (#set! injection.language "ruby"))