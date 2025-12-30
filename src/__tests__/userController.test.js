const userController = require('../controllers/userController');
const userService = require('../services/userService');

jest.mock('../services/userService');

describe('User Controller', () => {
  it('should register a user', async () => {
    const mockUser = { id: '1', name: 'John', email: 'john@example.com' };
    userService.createUser.mockResolvedValue(mockUser);

    const req = { body: { name: 'John', email: 'john@example.com' } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();

    await userController.registerUser(req, res, next);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(mockUser);
  });
});