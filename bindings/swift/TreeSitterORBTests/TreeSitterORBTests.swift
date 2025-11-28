import XCTest
import SwiftTreeSitter
import TreeSitterORB

final class TreeSitterORBTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_orb())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading ORB Template Language grammar")
    }
}
