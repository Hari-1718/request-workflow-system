import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { CreateRequestSchema, Request, RequestStatus } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get("role"); // Optional: Filter by what a role can see

  const requests = store.getRequests();
  
  return NextResponse.json(requests);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    const validationResult = CreateRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validationResult.error.format() },
        { status: 400 }
      );
    }

    const { title, description } = validationResult.data;
    
    // In a real app, user ID would come from session/auth
    // Simulating context with header or default
    const userId = request.headers.get("x-user-id") || "user-1"; 

    const user = store.getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 });
    }

    if (user.role !== "Creator") {
       return NextResponse.json({ error: "Only Creators can create requests" }, { status: 403 });
    }

    const newRequest: Request = {
      id: uuidv4(),
      title,
      description,
      status: "Draft",
      createdBy: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    store.createRequest(newRequest);

    return NextResponse.json(newRequest, { status: 201 });
  } catch (error) {
    console.error("Error creating request:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
