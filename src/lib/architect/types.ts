import { z } from "zod";

export const IntentSchema = z.object({
  appName: z.string(),
  tagline: z.string().optional(),
  primaryGoal: z.string(),
  targetAudience: z.string(),
  features: z.array(z.string()),
  techPreferences: z.array(z.string()),
});

export const SystemDesignSchema = z.object({
  entities: z.array(z.object({
    name: z.string(),
    description: z.string(),
    fields: z.array(z.object({
      name: z.string(),
      type: z.string(),
      required: z.boolean(),
      description: z.string()
    }))
  })),
  roles: z.array(z.object({
    name: z.string(),
    permissions: z.array(z.string())
  })),
  pages: z.array(z.object({
    name: z.string(),
    route: z.string(),
    purpose: z.string(),
    components: z.array(z.string())
  }))
});

export const UISchemaObject = z.object({
  pages: z.array(z.object({
    route: z.string(),
    layout: z.enum(['sidebar', 'centered', 'full']),
    components: z.array(z.object({
      id: z.string(),
      type: z.string(),
      props: z.record(z.string(), z.any()),
      dataMapping: z.object({
        apiEndpoint: z.string(),
        field: z.string()
      }).optional()
    }))
  }))
});

export const APISchemaObject = z.object({
  endpoints: z.array(z.object({
    path: z.string(),
    method: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
    description: z.string(),
    requestBody: z.record(z.string(), z.any()).optional(),
    responseBody: z.record(z.string(), z.any()),
    roles: z.array(z.string())
  }))
});

export const DBSchemaObject = z.object({
  tables: z.array(z.object({
    name: z.string(),
    columns: z.array(z.object({
      name: z.string(),
      type: z.string(),
      primaryKey: z.boolean().optional(),
      foreignKey: z.string().optional(),
      nullable: z.boolean()
    }))
  }))
});

export const AuthSchemaObject = z.object({
  roles: z.array(z.string()),
  rules: z.array(z.object({
    resource: z.string(),
    action: z.string(),
    condition: z.string()
  }))
});

export interface IntentContext extends z.infer<typeof IntentSchema> {}
export interface SystemDesign extends z.infer<typeof SystemDesignSchema> {}
export interface UISchema extends z.infer<typeof UISchemaObject> {}
export interface APISchema extends z.infer<typeof APISchemaObject> {}
export interface DBSchema extends z.infer<typeof DBSchemaObject> {}
export interface AuthSchema extends z.infer<typeof AuthSchemaObject> {}

export interface ProjectBlueprint {
  intent: IntentContext;
  design: SystemDesign;
  ui: UISchema;
  api: APISchema;
  db: DBSchema;
  auth: AuthSchema;
}

export enum PipelineStage {
  INTENT = "INTENT",
  DESIGN = "DESIGN",
  UI_SCHEMA = "UI_SCHEMA",
  API_SCHEMA = "API_SCHEMA",
  DB_SCHEMA = "DB_SCHEMA",
  AUTH_SCHEMA = "AUTH_SCHEMA",
  REFINEMENT = "REFINEMENT",
  VALIDATION = "VALIDATION",
}

export interface StageResult {
  stage: PipelineStage;
  status: 'pending' | 'running' | 'completed' | 'failed';
  data?: any;
  error?: string;
  duration?: number;
}
