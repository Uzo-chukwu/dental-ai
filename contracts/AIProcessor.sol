// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AIProcessor {
    struct Request {
        bytes32 inputHash;
        address requester;
        uint256 timestamp;
        bool processed;
        bytes32 outputHash;
    }

    mapping(bytes32 => Request) public requests;
    bytes32[] public requestHashes;

    event RequestSubmitted(bytes32 indexed inputHash, address requester, uint256 timestamp);
    event RequestProcessed(bytes32 indexed inputHash, bytes32 outputHash, uint256 timestamp);

    function submitRequest(bytes32 inputHash) external {
        require(requests[inputHash].timestamp == 0, "Request already exists");
        
        requests[inputHash] = Request({
            inputHash: inputHash,
            requester: msg.sender,
            timestamp: block.timestamp,
            processed: false,
            outputHash: bytes32(0)
        });
        
        requestHashes.push(inputHash);
        
        emit RequestSubmitted(inputHash, msg.sender, block.timestamp);
    }

    function markProcessed(bytes32 inputHash, bytes32 outputHash) external {
        // In production, add access control for 0G Compute
        Request storage request = requests[inputHash];
        require(request.timestamp > 0, "Request not found");
        require(!request.processed, "Already processed");
        
        request.processed = true;
        request.outputHash = outputHash;
        
        emit RequestProcessed(inputHash, outputHash, block.timestamp);
    }

    function getRequest(bytes32 inputHash) external view returns (Request memory) {
        return requests[inputHash];
    }

    function getAllRequestHashes() external view returns (bytes32[] memory) {
        return requestHashes;
    }

    function getRequestCount() external view returns (uint256) {
        return requestHashes.length;
    }
}