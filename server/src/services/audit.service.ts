import type { Prisma, PrismaClient } from '@prisma/client';

export interface RecordAuditLogInput {
  adminId: string;
  action: 'CREATE' | 'UPDATE' | 'VERIFY' | 'DEACTIVATE' | 'PUBLISH' | 'DELETE';
  entity: 'Helpline' | 'MythFact' | 'Tip' | 'Story' | 'Article' | 'Quote';
  entityId: string;
  diff: Record<string, unknown>;
}

export async function recordAuditLog(
  prisma: PrismaClient,
  input: RecordAuditLogInput,
): Promise<void> {
  await prisma.auditLog.create({
    data: {
      adminId: input.adminId,
      action: input.action,
      entity: input.entity,
      entityId: input.entityId,
      diff: input.diff as Prisma.InputJsonValue,
    },
  });
}
