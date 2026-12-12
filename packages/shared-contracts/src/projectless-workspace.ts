import { z } from "zod";

export const PROJECTLESS_WORKSPACE_GET_METHOD = "codexhost/projectless-workspace/get";
export const PROJECTLESS_WORKSPACE_SET_METHOD = "codexhost/projectless-workspace/set";

const projectlessWorkspaceRootSchema = z.string().trim().min(1).max(32_768);

/** `root: null` keeps the Host's platform default; it never points at an existing session. */
export const projectlessWorkspacePreferenceSchema = z.strictObject({
  root: projectlessWorkspaceRootSchema.nullable(),
});

export const projectlessWorkspaceSettingsSchema = z.strictObject({
  root: projectlessWorkspaceRootSchema.nullable(),
  defaultRoot: projectlessWorkspaceRootSchema,
});

export const projectlessWorkspaceGetSchema = z.strictObject({});
export const projectlessWorkspaceSetSchema = projectlessWorkspacePreferenceSchema;

export type ProjectlessWorkspacePreference = z.infer<typeof projectlessWorkspacePreferenceSchema>;
export type ProjectlessWorkspaceSettings = z.infer<typeof projectlessWorkspaceSettingsSchema>;
