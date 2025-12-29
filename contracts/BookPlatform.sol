// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract BookPlatform {
    struct Book {
        address author;
        string contentHash; // Arweave or IPFS hash
        uint256 totalTips;
    }

    mapping(uint256 => Book) public books;
    uint256 public bookCount;

    // Events
    event BookPublished(uint256 indexed bookId, address indexed author, string contentHash);
    event TipReceived(uint256 indexed bookId, address indexed author, address indexed tipper, uint256 amount);

    // Publish a book
    function publishBook(string memory _hash) public {
        bookCount++;
        books[bookCount] = Book(msg.sender, _hash, 0);
        
        emit BookPublished(bookCount, msg.sender, _hash);
    }

    // Tip an author
    function tipAuthor(uint256 _bookId) public payable {
        Book storage book = books[_bookId];
        require(book.author != address(0), "Book does not exist");
        require(msg.value > 0, "Tip must be > 0");
        
        // Transfer funds directly to author
        (bool success, ) = book.author.call{value: msg.value}("");
        require(success, "Transfer failed");
        
        book.totalTips += msg.value;
        
        emit TipReceived(_bookId, book.author, msg.sender, msg.value);
    }
}
