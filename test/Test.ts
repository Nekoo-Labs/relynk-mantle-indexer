import assert from "assert";
import { 
  TestHelpers,
  ProfileRegistry_EarningsWithdrawn
} from "generated";
const { MockDb, ProfileRegistry } = TestHelpers;

describe("ProfileRegistry contract EarningsWithdrawn event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for ProfileRegistry contract EarningsWithdrawn event
  const event = ProfileRegistry.EarningsWithdrawn.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("ProfileRegistry_EarningsWithdrawn is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await ProfileRegistry.EarningsWithdrawn.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualProfileRegistryEarningsWithdrawn = mockDbUpdated.entities.ProfileRegistry_EarningsWithdrawn.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedProfileRegistryEarningsWithdrawn: ProfileRegistry_EarningsWithdrawn = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      creator: event.params.creator,
      totalAmount: event.params.totalAmount,
      creatorAmount: event.params.creatorAmount,
      platformFeeAmount: event.params.platformFeeAmount,
      token: event.params.token,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualProfileRegistryEarningsWithdrawn, expectedProfileRegistryEarningsWithdrawn, "Actual ProfileRegistryEarningsWithdrawn should be the same as the expectedProfileRegistryEarningsWithdrawn");
  });
});
