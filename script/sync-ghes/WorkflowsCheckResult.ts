import { WorkflowDesc } from "./WorkflowDesc.1";


export interface WorkflowsCheckResult
{
  compatibleWorkflows: ReadonlyArray<WorkflowDesc>;
  incompatibleWorkflows: ReadonlyArray<WorkflowDesc>;
}
