// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title ResearchGrants
 * @notice Minimal autonomous research funding system
 * @dev Manages grants, milestones, and IP registration
 */
contract ResearchGrants {
    struct Milestone {
        string description;
        bool completed;
        uint256 amount;
    }

    struct Grant {
        address researcher;
        uint256 totalAmount;
        uint256 releasedAmount;
        Milestone[] milestones;
        bool isFunded;
    }

    // State
    uint256 public grantCounter;
    uint256 public treasuryBalance;
    mapping(uint256 => Grant) public grants;
    mapping(bytes32 => bool) public ipRegistry;
    mapping(bytes32 => uint256) public ipTimestamps;

    // Events
    event GrantApplied(uint256 indexed grantId, address indexed researcher, uint256 totalAmount);
    event GrantFunded(uint256 indexed grantId, uint256 amount);
    event MilestoneReleased(uint256 indexed grantId, uint256 milestoneIndex, uint256 amount);
    event IPRegistered(bytes32 indexed contentHash, address indexed owner, uint256 timestamp);
    event TreasuryContribution(address indexed contributor, uint256 amount);

    /**
     * @notice Apply for a research grant
     * @param totalAmount Total funding requested
     * @param milestoneDescriptions Array of milestone descriptions
     * @param milestoneAmounts Array of funding amounts per milestone
     */
    function applyGrant(
        uint256 totalAmount,
        string[] memory milestoneDescriptions,
        uint256[] memory milestoneAmounts
    ) external returns (uint256) {
        require(milestoneDescriptions.length > 0, "No milestones");
        require(milestoneDescriptions.length == milestoneAmounts.length, "Length mismatch");

        uint256 sum = 0;
        for (uint256 i = 0; i < milestoneAmounts.length; i++) {
            sum += milestoneAmounts[i];
        }
        require(sum == totalAmount, "Amounts don't match total");

        uint256 grantId = grantCounter++;
        Grant storage grant = grants[grantId];
        grant.researcher = msg.sender;
        grant.totalAmount = totalAmount;
        grant.releasedAmount = 0;
        grant.isFunded = false;

        for (uint256 i = 0; i < milestoneDescriptions.length; i++) {
            grant.milestones.push(Milestone({
                description: milestoneDescriptions[i],
                completed: false,
                amount: milestoneAmounts[i]
            }));
        }

        emit GrantApplied(grantId, msg.sender, totalAmount);
        return grantId;
    }

    /**
     * @notice Fund a grant from treasury
     * @param grantId The grant to fund
     */
    function fundGrant(uint256 grantId) external {
        Grant storage grant = grants[grantId];
        require(grant.researcher != address(0), "Grant doesn't exist");
        require(!grant.isFunded, "Already funded");
        require(treasuryBalance >= grant.totalAmount, "Insufficient treasury");

        grant.isFunded = true;
        treasuryBalance -= grant.totalAmount;

        emit GrantFunded(grantId, grant.totalAmount);
    }

    /**
     * @notice Release funds for a completed milestone
     * @param grantId The grant ID
     * @param milestoneIndex The milestone to release
     */
    function releaseMilestone(uint256 grantId, uint256 milestoneIndex) external {
        Grant storage grant = grants[grantId];
        require(grant.isFunded, "Grant not funded");
        require(milestoneIndex < grant.milestones.length, "Invalid milestone");

        Milestone storage milestone = grant.milestones[milestoneIndex];
        require(!milestone.completed, "Already completed");

        milestone.completed = true;
        grant.releasedAmount += milestone.amount;

        // Transfer funds to researcher
        payable(grant.researcher).transfer(milestone.amount);

        emit MilestoneReleased(grantId, milestoneIndex, milestone.amount);
    }

    /**
     * @notice Register intellectual property hash
     * @param contentHash SHA-256 hash of the deliverable
     */
    function recordIP(bytes32 contentHash) external {
        require(!ipRegistry[contentHash], "IP already registered");

        ipRegistry[contentHash] = true;
        ipTimestamps[contentHash] = block.timestamp;

        emit IPRegistered(contentHash, msg.sender, block.timestamp);
    }

    /**
     * @notice Contribute to treasury
     */
    function contribute() external payable {
        require(msg.value > 0, "Zero contribution");
        treasuryBalance += msg.value;
        emit TreasuryContribution(msg.sender, msg.value);
    }

    /**
     * @notice Get grant details
     * @param grantId The grant to query
     */
    function getGrant(uint256 grantId) external view returns (
        address researcher,
        uint256 totalAmount,
        uint256 releasedAmount,
        bool isFunded,
        uint256 milestoneCount
    ) {
        Grant storage grant = grants[grantId];
        return (
            grant.researcher,
            grant.totalAmount,
            grant.releasedAmount,
            grant.isFunded,
            grant.milestones.length
        );
    }

    /**
     * @notice Get milestone details
     * @param grantId The grant ID
     * @param milestoneIndex The milestone index
     */
    function getMilestone(uint256 grantId, uint256 milestoneIndex) external view returns (
        string memory description,
        bool completed,
        uint256 amount
    ) {
        require(milestoneIndex < grants[grantId].milestones.length, "Invalid milestone");
        Milestone storage milestone = grants[grantId].milestones[milestoneIndex];
        return (milestone.description, milestone.completed, milestone.amount);
    }

    /**
     * @notice Verify IP registration
     * @param contentHash The hash to check
     */
    function verifyIP(bytes32 contentHash) external view returns (bool registered, uint256 timestamp) {
        return (ipRegistry[contentHash], ipTimestamps[contentHash]);
    }

    // Allow contract to receive BNB
    receive() external payable {
        treasuryBalance += msg.value;
        emit TreasuryContribution(msg.sender, msg.value);
    }
}
