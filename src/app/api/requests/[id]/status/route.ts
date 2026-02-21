import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { canTransition } from "@/lib/workflow";
import { RequestStatus, RequestStatusSchema } from "@/lib/types";
import { z } from "zod";

const UpdateStatusSchema = z.object({
  status: RequestStatusSchema,
  userId: z.string().min(1, "User ID is required"),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Validate payload
    const validation = UpdateStatusSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { status, userId } = validation.data;

    const reqItem = store.getRequest(id);
    if (!reqItem) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 });
    }

    const user = store.getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 });
    }

    // Validate Transition
    const transitionCheck = canTransition(reqItem.status, status as RequestStatus, user.role);
    if (!transitionCheck.allowed) {
      return NextResponse.json(
        { error: transitionCheck.error },
        { status: 403 }
      );
    }

    // Apply Update
    const updatedRequest = store.updateRequestStatus(id, status as RequestStatus);

    return NextResponse.json(updatedRequest);
  } catch (error) {
    console.error("Error updating status:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
