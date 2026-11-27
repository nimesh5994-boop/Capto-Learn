ALTER TABLE "interview_tests" ADD COLUMN "phase" text DEFAULT 'mcq' NOT NULL;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_kind" text;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_minutes" integer;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_task_id" text;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_answers" jsonb;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "mcq_completed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_started_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_deadline_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "interview_tests" ADD COLUMN "practical_score" integer;