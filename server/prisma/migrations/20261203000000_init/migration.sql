-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "HelplineCategory" AS ENUM ('GENERAL', 'STUDENT', 'SUICIDE_PREVENTION', 'WOMEN', 'CHILD', 'SUBSTANCE', 'ELDERLY', 'EMERGENCY');

-- CreateEnum
CREATE TYPE "HelplineStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'NEEDS_REVIEW');

-- CreateEnum
CREATE TYPE "TipCategory" AS ENUM ('EXAM_STRESS', 'SLEEP', 'ANXIETY', 'LONELINESS', 'GENERAL');

-- CreateEnum
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "AdminRole" AS ENUM ('ADMIN', 'EDITOR');

-- CreateTable
CREATE TABLE "helplines" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "phone_primary" TEXT NOT NULL,
    "phone_alt" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "whatsapp" TEXT,
    "website" TEXT,
    "email" TEXT,
    "category" "HelplineCategory" NOT NULL,
    "is_24x7" BOOLEAN NOT NULL DEFAULT false,
    "hours_text" TEXT,
    "languages" TEXT[],
    "states" TEXT[],
    "operated_by" TEXT NOT NULL,
    "source_url" TEXT NOT NULL,
    "last_verified_at" DATE NOT NULL,
    "verified_by" TEXT NOT NULL,
    "status" "HelplineStatus" NOT NULL DEFAULT 'NEEDS_REVIEW',
    "priority" INTEGER NOT NULL DEFAULT 100,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "helplines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "myth_facts" (
    "id" UUID NOT NULL,
    "myth" JSONB NOT NULL,
    "fact" JSONB NOT NULL,
    "source_url" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "myth_facts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tips" (
    "id" UUID NOT NULL,
    "category" "TipCategory" NOT NULL,
    "title" JSONB NOT NULL,
    "body_md" JSONB NOT NULL,
    "when_to_seek_help" JSONB,
    "order" INTEGER NOT NULL DEFAULT 0,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tips_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stories" (
    "id" UUID NOT NULL,
    "title" JSONB NOT NULL,
    "body_md" JSONB NOT NULL,
    "content_warning" BOOLEAN NOT NULL DEFAULT false,
    "reviewed_by" TEXT NOT NULL,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "articles" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "body_md" JSONB NOT NULL,
    "type" TEXT NOT NULL,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quotes" (
    "id" UUID NOT NULL,
    "text" JSONB NOT NULL,
    "author" TEXT,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "quotes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_users" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" "AdminRole" NOT NULL DEFAULT 'EDITOR',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "admin_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" UUID NOT NULL,
    "admin_id" UUID NOT NULL,
    "action" TEXT NOT NULL,
    "entity" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "diff" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification_reports" (
    "id" UUID NOT NULL,
    "helpline_id" UUID NOT NULL,
    "reason" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "verification_reports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "helplines_slug_key" ON "helplines"("slug");

-- CreateIndex
CREATE INDEX "helplines_status_idx" ON "helplines"("status");

-- CreateIndex
CREATE INDEX "helplines_is_24x7_idx" ON "helplines"("is_24x7");

-- CreateIndex
CREATE INDEX "helplines_category_idx" ON "helplines"("category");

-- CreateIndex
CREATE INDEX "helplines_states_idx" ON "helplines" USING GIN ("states");

-- CreateIndex
CREATE INDEX "helplines_languages_idx" ON "helplines" USING GIN ("languages");

-- CreateIndex
CREATE INDEX "myth_facts_status_order_idx" ON "myth_facts"("status", "order");

-- CreateIndex
CREATE INDEX "tips_status_category_order_idx" ON "tips"("status", "category", "order");

-- CreateIndex
CREATE INDEX "stories_status_published_at_idx" ON "stories"("status", "published_at");

-- CreateIndex
CREATE UNIQUE INDEX "articles_slug_key" ON "articles"("slug");

-- CreateIndex
CREATE INDEX "articles_status_type_idx" ON "articles"("status", "type");

-- CreateIndex
CREATE INDEX "quotes_status_idx" ON "quotes"("status");

-- CreateIndex
CREATE UNIQUE INDEX "admin_users_email_key" ON "admin_users"("email");

-- CreateIndex
CREATE INDEX "audit_logs_entity_entity_id_idx" ON "audit_logs"("entity", "entity_id");

-- CreateIndex
CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs"("created_at");

-- CreateIndex
CREATE INDEX "verification_reports_helpline_id_idx" ON "verification_reports"("helpline_id");

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_admin_id_fkey" FOREIGN KEY ("admin_id") REFERENCES "admin_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_reports" ADD CONSTRAINT "verification_reports_helpline_id_fkey" FOREIGN KEY ("helpline_id") REFERENCES "helplines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
