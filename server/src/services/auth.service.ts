import type { AdminUser, PrismaClient } from '@prisma/client';
import type { AdminUserDto } from '@sahayasetu/shared';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { AppEnv } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

// Precomputed dummy cost-12 hash used when an account lookup misses to keep response timing uniform.
const DUMMY_PASSWORD_HASH = '$2b$12$C6UzMDM.H6dfI/f/IKcEeO9u6Q7pR9W4s6T9G5iH3hM8bT9e6yY6y';

export const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

export function serializeAdminUser(user: AdminUser): AdminUserDto {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
  };
}

export class AuthService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly env: AppEnv,
  ) {}

  async login(email: string, password: string): Promise<{ user: AdminUserDto; token: string }> {
    if (!this.env.JWT_SECRET) {
      throw new AppError(500, 'AUTH_CONFIG_ERROR', 'Admin authentication is not configured.');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.prisma.adminUser.findUnique({
      where: { email: normalizedEmail },
    });

    const isMatch = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_PASSWORD_HASH);
    if (!user || !isMatch) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
    }

    const token = jwt.sign(
      {
        email: user.email,
        role: user.role,
      },
      this.env.JWT_SECRET,
      {
        algorithm: 'HS256',
        expiresIn: '8h',
        subject: user.id,
      },
    );

    return {
      user: serializeAdminUser(user),
      token,
    };
  }

  async getMe(adminId: string): Promise<AdminUserDto> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id: adminId },
    });

    if (!user) {
      throw new AppError(401, 'UNAUTHORIZED', 'Authentication required.');
    }

    return serializeAdminUser(user);
  }
}
