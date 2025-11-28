package tree_sitter_orb_test

import (
	"testing"

	tree_sitter_orb "github.com/nicbet/tree-sitter-orb/bindings/go"
	tree_sitter "github.com/tree-sitter/go-tree-sitter"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_orb.Language())
	if language == nil {
		t.Errorf("Error loading ORB Template Language grammar")
	}
}
