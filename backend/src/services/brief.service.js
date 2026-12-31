
import mongoose from "mongoose";
import Brief from "../models/brief.model.js";
import { AppError } from "../utils/app-error.js";

const assertValidId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Brief not found", 404);
  }
};

// Populate the user who performed each activity
const populateActivityUsers = (query) => {
  return query.populate({
    path: "activity.performedBy",
    select: "name",
  });
};

// Safe status transition with activity tracking
const transitionBrief = async (
  ownerId,
  briefId,
  currentStatus,
  nextStatus,
  action,
  metadata = {}
) => {
  assertValidId(briefId);

  const performedAt = new Date();

  const brief = await populateActivityUsers(
    Brief.findOneAndUpdate(
      {
        _id: briefId,
        owner: ownerId,
        status: currentStatus,
      },
      {
        $set: {
          status: nextStatus,
          ...metadata,
        },
        $push: {
          activity: {
            action,
            performedBy: ownerId,
            performedAt,
          },
        },
      },
      {
        new: true,
        runValidators: true,
      }
    )
  );

  if (brief) {
    return brief;
  }

  const existingBrief = await Brief.findOne({
    _id: briefId,
    owner: ownerId,
  });

  if (!existingBrief) {
    throw new AppError("Brief not found", 404);
  }

  throw new AppError(
    `Cannot move brief from "${existingBrief.status}" to "${nextStatus}"`,
    409
  );
};

// Create brief with initial activity
export const createBrief = async (ownerId, data) => {
  const brief = await Brief.create({
    ...data,
    owner: ownerId,
    activity: [
      {
        action: "brief_created",
        performedBy: ownerId,
        performedAt: new Date(),
      },
    ],
  });

  await brief.populate({
    path: "activity.performedBy",
    select: "name",
  });

  return brief;
};

// Get all briefs with activity user names
export const getBriefs = async (ownerId) => {
  return populateActivityUsers(
    Brief.find({
      owner: ownerId,
    }).sort({ updatedAt: -1 })
  );
};

// Get one brief with activity user names
export const getBriefById = async (ownerId, briefId) => {
  assertValidId(briefId);

  const brief = await populateActivityUsers(
    Brief.findOne({
      _id: briefId,
      owner: ownerId,
    })
  );

  if (!brief) {
    throw new AppError("Brief not found", 404);
  }

  return brief;
};

// Update draft brief
export const updateBrief = async (ownerId, briefId, data) => {
  assertValidId(briefId);

  const brief = await Brief.findOneAndUpdate(
    {
      _id: briefId,
      owner: ownerId,
      status: "draft",
    },
    {
      $set: data,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (brief) {
    return brief;
  }

  const existingBrief = await Brief.findOne({
    _id: briefId,
    owner: ownerId,
  });

  if (!existingBrief) {
    throw new AppError("Brief not found", 404);
  }

  throw new AppError(
    "Only draft briefs can be edited",
    409
  );
};

// Submit brief for review
export const submitBriefForReview = async (
  ownerId,
  briefId
) => {
  const submittedAt = new Date();

  return transitionBrief(
    ownerId,
    briefId,
    "draft",
    "under_review",
    "submitted_for_review",
    { submittedAt }
  );
};

// Approve brief
export const approveBrief = async (ownerId, briefId) => {
  const approvedAt = new Date();

  return transitionBrief(
    ownerId,
    briefId,
    "under_review",
    "approved",
    "approved",
    {
      approvedAt,
      approvedBy: ownerId,
    }
  );
};

// Delete brief
export const deleteBrief = async (ownerId, briefId) => {
  assertValidId(briefId);

  const brief = await Brief.findOneAndDelete({
    _id: briefId,
    owner: ownerId,
  });

  if (!brief) {
    throw new AppError("Brief not found", 404);
  }

  return brief;
};
