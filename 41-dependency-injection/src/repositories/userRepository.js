// Repository - Data access layer
class UserRepository {
  constructor() {
    this.users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    ];
    this.nextId = 3;
  }

  findAll() {
    return [...this.users];
  }

  findById(id) {
    return this.users.find(u => u.id === id);
  }

  create(data) {
    const user = { id: this.nextId++, ...data };
    this.users.push(user);
    return user;
  }

  update(id, data) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return null;
    this.users[index] = { ...this.users[index], ...data };
    return this.users[index];
  }

  delete(id) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}

module.exports = UserRepository;
