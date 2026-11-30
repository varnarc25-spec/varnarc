CREATE TYPE "MobilePlatform" AS ENUM ('ANDROID', 'IOS');

CREATE TABLE "mobile_apps" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "platform" "MobilePlatform" NOT NULL,
    "package_name" TEXT NOT NULL,
    "store_url" TEXT,
    "icon_url" TEXT,
    "description" TEXT,
    "is_published" BOOLEAN NOT NULL DEFAULT false,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_by" UUID,
    "updated_by" UUID,

    CONSTRAINT "mobile_apps_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "mobile_apps_slug_key" ON "mobile_apps"("slug");
CREATE INDEX "mobile_apps_platform_idx" ON "mobile_apps"("platform");
