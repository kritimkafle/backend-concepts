/**
 * Transaction Service
 * Demonstrates various transaction patterns
 */

// Mock in-memory database for demonstration
let accounts = [
  { id: '1', name: 'Alice', balance: 1000 },
  { id: '2', name: 'Bob', balance: 500 },
];

let orders = [];
let inventory = [
  { id: '1', product: 'Widget', quantity: 100, price: 25 },
  { id: '2', product: 'Gadget', quantity: 50, price: 75 },
];

class TransactionService {
  /**
   * Transfer money between accounts (atomic operation)
   */
  static async transferMoney(fromId, toId, amount) {
    // Simulate transaction
    const fromAccount = accounts.find(a => a.id === fromId);
    const toAccount = accounts.find(a => a.id === toId);

    if (!fromAccount || !toAccount) {
      throw new Error('Account not found');
    }

    if (fromAccount.balance < amount) {
      throw new Error('Insufficient funds');
    }

    // Begin "transaction"
    const originalFromBalance = fromAccount.balance;
    const originalToBalance = toAccount.balance;

    try {
      // Debit
      fromAccount.balance -= amount;
      
      // Simulate potential failure
      if (amount > 9999) {
        throw new Error('Amount exceeds limit');
      }

      // Credit
      toAccount.balance += amount;

      return {
        success: true,
        from: { id: fromId, newBalance: fromAccount.balance },
        to: { id: toId, newBalance: toAccount.balance },
        amount,
      };
    } catch (error) {
      // Rollback
      fromAccount.balance = originalFromBalance;
      toAccount.balance = originalToBalance;
      throw error;
    }
  }

  /**
   * Create order with inventory update (multi-step transaction)
   */
  static async createOrderWithInventory(customerId, items) {
    const orderItems = [];
    const inventoryChanges = [];
    let total = 0;

    // Validate and prepare changes
    for (const item of items) {
      const product = inventory.find(p => p.id === item.productId);
      
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      if (product.quantity < item.quantity) {
        throw new Error(`Insufficient inventory for ${product.product}`);
      }

      inventoryChanges.push({
        product,
        originalQuantity: product.quantity,
        newQuantity: product.quantity - item.quantity,
      });

      orderItems.push({
        productId: item.productId,
        productName: product.product,
        quantity: item.quantity,
        price: product.price,
        subtotal: product.price * item.quantity,
      });

      total += product.price * item.quantity;
    }

    try {
      // Apply inventory changes
      for (const change of inventoryChanges) {
        change.product.quantity = change.newQuantity;
      }

      // Create order
      const order = {
        id: String(orders.length + 1),
        customerId,
        items: orderItems,
        total,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      orders.push(order);

      return { success: true, order };
    } catch (error) {
      // Rollback inventory changes
      for (const change of inventoryChanges) {
        change.product.quantity = change.originalQuantity;
      }
      throw error;
    }
  }

  /**
   * Get current state
   */
  static getState() {
    return { accounts, orders, inventory };
  }

  /**
   * Reset state for testing
   */
  static reset() {
    accounts = [
      { id: '1', name: 'Alice', balance: 1000 },
      { id: '2', name: 'Bob', balance: 500 },
    ];
    orders = [];
    inventory = [
      { id: '1', product: 'Widget', quantity: 100, price: 25 },
      { id: '2', product: 'Gadget', quantity: 50, price: 75 },
    ];
  }
}

module.exports = TransactionService;
