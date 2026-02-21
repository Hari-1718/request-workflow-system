import { RequestStatus, Role } from "./types";

type TransitionMap = Record<RequestStatus, RequestStatus[]>;

const VALID_TRANSITIONS: TransitionMap = {
  Draft: ["Submitted", "Cancelled"],
  Submitted: ["Approved", "Rejected", "Cancelled"],
  Approved: [],
  Rejected: [],
  Cancelled: [],
};

const ROLE_PERMISSIONS: Record<Role, Record<string, RequestStatus[]>> = {
  Creator: {
    Draft: ["Submitted", "Cancelled"],
    Submitted: ["Cancelled"], // Creator can cancel but cannot approve/reject
    Approved: [],
    Rejected: [],
    Cancelled: [],
  },
  Reviewer: {
    Draft: [],
    Submitted: ["Approved", "Rejected"],
    Approved: [],
    Rejected: [],
    Cancelled: [],
  },
};

export function canTransition(
  currentStatus: RequestStatus,
  targetStatus: RequestStatus,
  userRole: Role
): { allowed: boolean; error?: string } {
  // 1. Validate if transition is logically possible in the state machine
  const possibleTransitions = VALID_TRANSITIONS[currentStatus];
  if (!possibleTransitions.includes(targetStatus)) {
    return {
      allowed: false,
      error: `Invalid transition: Cannot move from \${currentStatus} to \${targetStatus}.`,
    };
  }

  // 2. Validate if the User Role is allowed to perform this transition
  const allowedForRole = ROLE_PERMISSIONS[userRole] && ROLE_PERMISSIONS[userRole][currentStatus] ? ROLE_PERMISSIONS[userRole][currentStatus] : [];
  if (!allowedForRole.includes(targetStatus)) {
    return {
      allowed: false,
      error: `Permission denied: \${userRole} cannot move request from \${currentStatus} to \${targetStatus}.`,
    };
  }

  return { allowed: true };
}
