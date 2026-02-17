// Service - Business logic layer
class UserService {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  getAllUsers() {
    this.logger.log('Fetching all users');
    return this.userRepository.findAll();
  }

  getUserById(id) {
    this.logger.log(`Fetching user ${id}`);
    const user = this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  createUser(data) {
    this.logger.log(`Creating user: ${data.name}`);
    
    if (!data.name || !data.email) {
      throw new Error('Name and email are required');
    }

    return this.userRepository.create(data);
  }

  updateUser(id, data) {
    this.logger.log(`Updating user ${id}`);
    const user = this.userRepository.update(id, data);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  deleteUser(id) {
    this.logger.log(`Deleting user ${id}`);
    const deleted = this.userRepository.delete(id);
    if (!deleted) {
      throw new Error('User not found');
    }
    return true;
  }
}

module.exports = UserService;
