import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the attribute that contains the subject identifier (such as username, user ID, or
 * email) in IAM Identity Center.
 */
export const SubjectKey = {
  UserName: "UserName",
  UserId: "UserId",
  Email: "Email",
} as const;
export type SubjectKey = (typeof SubjectKey)[keyof typeof SubjectKey] | (string & {});

export const subjectKeySchema: EnumSchema<SubjectKey> = s.enumOf<SubjectKey>(SubjectKey);
