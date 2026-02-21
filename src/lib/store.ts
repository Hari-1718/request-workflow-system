import { Request, User, RequestStatus } from "./types";

export class InMemoryStore {
  private static instance: InMemoryStore;
  private users: User[] = [
    { id: "user-1", name: "Alice (Creator)", role: "Creator" },
    { id: "user-2", name: "Bob (Reviewer)", role: "Reviewer" },
  ];
  private requests: Request[] = [];

  private constructor() { }

  public static getInstance(): InMemoryStore {
    if (!InMemoryStore.instance) {
      InMemoryStore.instance = new InMemoryStore();
    }
    return InMemoryStore.instance;
  }

  getUsers(): User[] {
    return this.users;
  }

  getUser(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  getRequests(): Request[] {
    return this.requests;
  }

  getRequest(id: string): Request | undefined {
    return this.requests.find((r) => r.id === id);
  }

  createRequest(request: Request): void {
    this.requests.push(request);
  }

  updateRequestStatus(id: string, status: RequestStatus): Request | undefined {
    const request = this.requests.find((r) => r.id === id);
    if (request) {
      request.status = status;
      request.updatedAt = new Date();
    }
    return request;
  }
}

export const store = InMemoryStore.getInstance();
