// Mock data service for demo purposes

// Mock users
export const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+251911234567",
    avatar: null,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+251922345678",
    avatar: null,
    createdAt: "2024-01-20",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    phone: "+251933456789",
    avatar: null,
    createdAt: "2024-02-01",
  },
  {
    id: "4",
    name: "Sarah Williams",
    email: "sarah@example.com",
    phone: "+251944567890",
    avatar: null,
    createdAt: "2024-02-10",
  },
];

// Mock ekubs
export const mockEkubs = [
  {
    _id: "1",
    name: "Meskel Ekub",
    description: "Community monthly savings for Meskel celebration",
    frequency: "monthly",
    contributionAmount: 5000,
    totalMembers: 10,
    currentMembers: 8,
    startDate: "2024-01-01",
    createdBy: "1",
    status: "active",
    rotationOrder: ["1", "2", "3", "4", "5", "6", "7", "8"],
    currentRotation: 2,
    members: [
      { userId: "1", joinedAt: "2024-01-01", rotationPosition: 1, hasReceived: false },
      { userId: "2", joinedAt: "2024-01-01", rotationPosition: 2, hasReceived: false },
      { userId: "3", joinedAt: "2024-01-01", rotationPosition: 3, hasReceived: false },
      { userId: "4", joinedAt: "2024-01-01", rotationPosition: 4, hasReceived: false },
    ],
  },
  {
    _id: "2",
    name: "Friends Ekub",
    description: "Group weekly rotation for friends",
    frequency: "weekly",
    contributionAmount: 2000,
    totalMembers: 5,
    currentMembers: 5,
    startDate: "2024-02-01",
    createdBy: "2",
    status: "active",
    rotationOrder: ["2", "1", "3", "4", "5"],
    currentRotation: 1,
    members: [
      { userId: "2", joinedAt: "2024-02-01", rotationPosition: 1, hasReceived: false },
      { userId: "1", joinedAt: "2024-02-01", rotationPosition: 2, hasReceived: false },
      { userId: "3", joinedAt: "2024-02-01", rotationPosition: 3, hasReceived: false },
      { userId: "4", joinedAt: "2024-02-01", rotationPosition: 4, hasReceived: false },
      { userId: "5", joinedAt: "2024-02-01", rotationPosition: 5, hasReceived: false },
    ],
  },
  {
    _id: "3",
    name: "Family Savings",
    description: "Monthly family ekub for household expenses",
    frequency: "monthly",
    contributionAmount: 10000,
    totalMembers: 6,
    currentMembers: 6,
    startDate: "2024-01-15",
    createdBy: "3",
    status: "active",
    rotationOrder: ["3", "1", "2", "4", "5", "6"],
    currentRotation: 0,
    members: [
      { userId: "3", joinedAt: "2024-01-15", rotationPosition: 1, hasReceived: false },
      { userId: "1", joinedAt: "2024-01-15", rotationPosition: 2, hasReceived: false },
      { userId: "2", joinedAt: "2024-01-15", rotationPosition: 3, hasReceived: false },
      { userId: "4", joinedAt: "2024-01-15", rotationPosition: 4, hasReceived: false },
    ],
  },
];

// Mock transactions
export const mockTransactions = [
  {
    _id: "1",
    ekubId: "1",
    ekubName: "Meskel Ekub",
    userId: "1",
    userName: "John Doe",
    type: "contribution",
    amount: 5000,
    date: "2024-03-01",
    status: "completed",
  },
  {
    _id: "2",
    ekubId: "1",
    ekubName: "Meskel Ekub",
    userId: "2",
    userName: "Jane Smith",
    type: "payout",
    amount: 40000,
    date: "2024-02-01",
    status: "completed",
  },
  {
    _id: "3",
    ekubId: "2",
    ekubName: "Friends Ekub",
    userId: "1",
    userName: "John Doe",
    type: "contribution",
    amount: 2000,
    date: "2024-03-05",
    status: "completed",
  },
  {
    _id: "4",
    ekubId: "1",
    ekubName: "Meskel Ekub",
    userId: "3",
    userName: "Mike Johnson",
    type: "contribution",
    amount: 5000,
    date: "2024-03-01",
    status: "completed",
  },
  {
    _id: "5",
    ekubId: "2",
    ekubName: "Friends Ekub",
    userId: "2",
    userName: "Jane Smith",
    type: "payout",
    amount: 10000,
    date: "2024-02-28",
    status: "completed",
  },
];

// Helper functions to simulate API calls
export const mockApi = {
  // Get all ekubs
  getEkubs: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockEkubs), 300);
    });
  },

  // Get ekub by ID
  getEkubById: (id) => {
    return new Promise((resolve) => {
      const ekub = mockEkubs.find((e) => e._id === id);
      setTimeout(() => resolve(ekub || null), 300);
    });
  },

  // Get user's ekubs
  getUserEkubs: (userId) => {
    return new Promise((resolve) => {
      const userEkubs = mockEkubs.filter((ekub) =>
        ekub.members.some((m) => m.userId === userId)
      );
      setTimeout(() => resolve(userEkubs), 300);
    });
  },

  // Get transactions for user
  getUserTransactions: (userId) => {
    return new Promise((resolve) => {
      const userTransactions = mockTransactions.filter((t) => t.userId === userId);
      setTimeout(() => resolve(userTransactions), 300);
    });
  },

  // Get transactions for ekub
  getEkubTransactions: (ekubId) => {
    return new Promise((resolve) => {
      const ekubTransactions = mockTransactions.filter((t) => t.ekubId === ekubId);
      setTimeout(() => resolve(ekubTransactions), 300);
    });
  },

  // Get user by ID
  getUserById: (id) => {
    return new Promise((resolve) => {
      const user = mockUsers.find((u) => u.id === id);
      setTimeout(() => resolve(user || null), 300);
    });
  },

  // Create ekub
  createEkub: (ekubData) => {
    return new Promise((resolve) => {
      const newEkub = {
        _id: String(mockEkubs.length + 1),
        ...ekubData,
        currentMembers: 1,
        status: "active",
        currentRotation: 0,
        rotationOrder: [ekubData.createdBy],
        members: [
          {
            userId: ekubData.createdBy,
            joinedAt: new Date().toISOString().split("T")[0],
            rotationPosition: 1,
            hasReceived: false,
          },
        ],
      };
      mockEkubs.push(newEkub);
      setTimeout(() => resolve(newEkub), 500);
    });
  },

  // Join ekub
  joinEkub: (ekubId, userId) => {
    return new Promise((resolve, reject) => {
      const ekub = mockEkubs.find((e) => e._id === ekubId);
      if (!ekub) {
        setTimeout(() => reject(new Error("Ekub not found")), 300);
        return;
      }
      if (ekub.currentMembers >= ekub.totalMembers) {
        setTimeout(() => reject(new Error("Ekub is full")), 300);
        return;
      }
      if (ekub.members.some((m) => m.userId === userId)) {
        setTimeout(() => reject(new Error("Already a member")), 300);
        return;
      }

      ekub.currentMembers += 1;
      ekub.members.push({
        userId,
        joinedAt: new Date().toISOString().split("T")[0],
        rotationPosition: ekub.currentMembers,
        hasReceived: false,
      });
      ekub.rotationOrder.push(userId);

      setTimeout(() => resolve(ekub), 500);
    });
  },

  // Make payment (contribution)
  makePayment: (ekubId, userId, amount, paymentMethod) => {
    return new Promise((resolve, reject) => {
      const ekub = mockEkubs.find((e) => e._id === ekubId);
      if (!ekub) {
        setTimeout(() => reject(new Error("Ekub not found")), 300);
        return;
      }

      const isMember = ekub.members.some((m) => m.userId === userId);
      if (!isMember) {
        setTimeout(() => reject(new Error("You are not a member of this Ekub")), 300);
        return;
      }

      const user = mockUsers.find((u) => u.id === userId);
      const newTransaction = {
        _id: String(mockTransactions.length + 1),
        ekubId,
        ekubName: ekub.name,
        userId,
        userName: user?.name || "Unknown User",
        type: "contribution",
        amount,
        date: new Date().toISOString().split("T")[0],
        status: "completed",
        paymentMethod,
      };

      mockTransactions.push(newTransaction);
      setTimeout(() => resolve(newTransaction), 500);
    });
  },

  // Receive payout
  receivePayout: (ekubId, userId, amount, payoutMethod, accountDetails) => {
    return new Promise((resolve, reject) => {
      const ekub = mockEkubs.find((e) => e._id === ekubId);
      if (!ekub) {
        setTimeout(() => reject(new Error("Ekub not found")), 300);
        return;
      }

      const isMember = ekub.members.some((m) => m.userId === userId);
      if (!isMember) {
        setTimeout(() => reject(new Error("You are not a member of this Ekub")), 300);
        return;
      }

      // Check if it's user's turn
      const currentRecipientId = ekub.rotationOrder[ekub.currentRotation];
      if (currentRecipientId !== userId) {
        setTimeout(() => reject(new Error("It's not your turn to receive payout")), 300);
        return;
      }

      const member = ekub.members.find((m) => m.userId === userId);
      if (member?.hasReceived) {
        setTimeout(() => reject(new Error("You have already received your payout")), 300);
        return;
      }

      const user = mockUsers.find((u) => u.id === userId);
      const newTransaction = {
        _id: String(mockTransactions.length + 1),
        ekubId,
        ekubName: ekub.name,
        userId,
        userName: user?.name || "Unknown User",
        type: "payout",
        amount,
        date: new Date().toISOString().split("T")[0],
        status: "completed",
        payoutMethod,
        accountDetails,
      };

      mockTransactions.push(newTransaction);

      // Mark member as having received payout
      if (member) {
        member.hasReceived = true;
      }

      // Move to next rotation
      ekub.currentRotation += 1;
      if (ekub.currentRotation >= ekub.rotationOrder.length) {
        ekub.status = "completed";
      }

      setTimeout(() => resolve(newTransaction), 500);
    });
  },
};

