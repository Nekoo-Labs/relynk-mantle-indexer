/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  ProfileRegistry,
  ProfileRegistry_EarningsWithdrawn,
  ProfileRegistry_OwnershipTransferred,
  ProfileRegistry_PlatformFeeUpdated,
  ProfileRegistry_ProfileCreated,
  ProfileRegistry_ProfileFeeConfigUpdated,
  ProfileRegistry_ProfileUpdated,
  RelynkProcessor,
  RelynkProcessor_ContentPurchased,
  RelynkProcessor_DonationProcessed,
  RelynkProcessor_OwnershipTransferred,
  RelynkProcessor_PaymentProcessed,
  RelynkProcessor_ProductPurchased,
} from "generated";

ProfileRegistry.EarningsWithdrawn.handler(async ({ event, context }) => {
  const entity: ProfileRegistry_EarningsWithdrawn = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    creator: event.params.creator,
    totalAmount: event.params.totalAmount,
    creatorAmount: event.params.creatorAmount,
    platformFeeAmount: event.params.platformFeeAmount,
    token: event.params.token,
  };

  context.ProfileRegistry_EarningsWithdrawn.set(entity);
});

ProfileRegistry.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: ProfileRegistry_OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  };

  context.ProfileRegistry_OwnershipTransferred.set(entity);
});

ProfileRegistry.PlatformFeeUpdated.handler(async ({ event, context }) => {
  const entity: ProfileRegistry_PlatformFeeUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldFee: event.params.oldFee,
    newFee: event.params.newFee,
  };

  context.ProfileRegistry_PlatformFeeUpdated.set(entity);
});

ProfileRegistry.ProfileCreated.handler(async ({ event, context }) => {
  const entity: ProfileRegistry_ProfileCreated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    username: event.params.username,
    ipfsHash: event.params.ipfsHash,
    timestamp: event.params.timestamp,
  };

  context.ProfileRegistry_ProfileCreated.set(entity);
});

ProfileRegistry.ProfileFeeConfigUpdated.handler(async ({ event, context }) => {
  const entity: ProfileRegistry_ProfileFeeConfigUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    username: event.params.username,
    useCustomFees: event.params.useCustomFees,
    platformFeePercent: event.params.platformFeePercent,
  };

  context.ProfileRegistry_ProfileFeeConfigUpdated.set(entity);
});

ProfileRegistry.ProfileUpdated.handler(async ({ event, context }) => {
  const entity: ProfileRegistry_ProfileUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    username: event.params.username,
    newIpfsHash: event.params.newIpfsHash,
    timestamp: event.params.timestamp,
  };

  context.ProfileRegistry_ProfileUpdated.set(entity);
});

RelynkProcessor.ContentPurchased.handler(async ({ event, context }) => {
  const entity: RelynkProcessor_ContentPurchased = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    linkId: event.params.linkId,
    buyer: event.params.buyer,
    creator: event.params.creator,
    amount: event.params.amount,
    token: event.params.token,
    contentHash: event.params.contentHash,
    timestamp: event.params.timestamp,
  };

  context.RelynkProcessor_ContentPurchased.set(entity);
});

RelynkProcessor.DonationProcessed.handler(async ({ event, context }) => {
  const entity: RelynkProcessor_DonationProcessed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    linkId: event.params.linkId,
    donor: event.params.donor,
    creator: event.params.creator,
    amount: event.params.amount,
    platformFee: event.params.platformFee,
    token: event.params.token,
    message: event.params.message,
    timestamp: event.params.timestamp,
  };

  context.RelynkProcessor_DonationProcessed.set(entity);
});

RelynkProcessor.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: RelynkProcessor_OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  };

  context.RelynkProcessor_OwnershipTransferred.set(entity);
});

RelynkProcessor.PaymentProcessed.handler(async ({ event, context }) => {
  const entity: RelynkProcessor_PaymentProcessed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    linkId: event.params.linkId,
    payer: event.params.payer,
    creator: event.params.creator,
    linkType: event.params.linkType,
    amount: event.params.amount,
    token: event.params.token,
    timestamp: event.params.timestamp,
  };

  context.RelynkProcessor_PaymentProcessed.set(entity);
});

RelynkProcessor.ProductPurchased.handler(async ({ event, context }) => {
  const entity: RelynkProcessor_ProductPurchased = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    linkId: event.params.linkId,
    buyer: event.params.buyer,
    creator: event.params.creator,
    amount: event.params.amount,
    token: event.params.token,
    productData: event.params.productData,
    timestamp: event.params.timestamp,
  };

  context.RelynkProcessor_ProductPurchased.set(entity);
});
