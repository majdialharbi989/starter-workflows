import { promises as fs } from "fs";
import { safeLoad } from "js-yaml";
import { basename, extname, join } from "path";
import { exec } from "./exec";
import { WorkflowDesc } from "./WorkflowDesc.1";
import { WorkflowsCheckResult } from "./WorkflowsCheckResult";

/**
 * Checks if a workflow is compatible with GHES.
 *
 * This function takes a path to a workflow YAML file and a set of enabled actions.
 * It then reads the YAML file and checks if all actions used in the workflow are enabled.
 * If any action is not enabled, the function returns false. If all actions are enabled, the function returns true.
 *
 * @param {string} workflowPath Path to workflow YAML file
 * @param {Set<string>} enabledActions Set of enabled actions
 * @returns {Promise<boolean>} True if the workflow is compatible, false otherwise
 */
export async function isWorkflowCompatibleWithEnabledActions(
  workflowPath: string,
  enabledActions: Set<string>
): Promise<boolean> {
  try {
    // Read the YAML file
    const workflowFileContent = await fs.readFile(workflowPath, "utf8");

    // Parse the YAML file
    const workflow = safeLoad(workflowFileContent);

    // Iterate over all jobs in the workflow
    for (const job of Object.values(workflow.jobs || {})) {
      // Iterate over all steps in the job
      for (const step of job.steps || []) {
        // If the step doesn't have a uses field, skip it
        if (!step.uses) {
          continue;
        }

        // Extract the action name from the uses field
        const [actionName] = step.uses.split("@");

        // Check if the action name is in the set of enabled actions
        // If it is not, return false
        if (!enabledActions.has(actionName.toLowerCase())) {
          // TODO: Check if the action is a certified action
          // If it is, return false
          // If it is not, check if the action is a third party action
          // If it is, check if the action is installed in the repository
          // If it is not, return false
          if (!isCertifiedAction(actionName)) {
            if (isThirdPartyAction(actionName)) {
              if (!isActionInstalledInRepository(actionName, workflowPath)) {
                return false;
              }
            } else {
              return false;
            }
          }
        }
      }
    }

    // If all actions are enabled, return true
    return true;
  } catch (error) {
    // Rethrow the error
    throw error;
  }
}

/**
 * Checks if an action is a certified action.
 *
 * This function takes an action name and checks if it is a certified action.
 * If it is, the function returns true. If it is not, the function returns false.
 *
 * @param {string} actionName The action name
 * @returns {boolean} True if the action is certified, false otherwise
 */
function isCertifiedAction(actionName: string): boolean {
  // Split the action name into two parts, the owner and the repository name
  const [owner, repositoryName] = actionName.split("/");

  // Check if the owner is "actions"
  return owner === "actions";
}

/**
 * Checks if an action is a third party action.
 *
 * This function takes an action name and checks if it is a third party action.
 * If it is, the function returns true. If it is not, the function returns false.
 *
 * @param {string} actionName The action name
 * @returns {boolean} True if the action is a third party action, false otherwise
 */
function isThirdPartyAction(actionName: string): boolean {
  // Split the action name into two parts, the owner and the repository name
  const [owner] = actionName.split("/");

  // Check if the owner is not "actions"
  return owner !== "actions";
}

/**
 * Checks if an action is installed in the repository.
 *
 * This function takes an action name and a path to a workflow YAML file and checks if the action is installed in the repository.
 * If it is, the function returns true. If it is not, the function returns false.
 *
 * @param {string} actionName The action name
 * @param {string} workflowPath Path to workflow YAML file
 * @returns {boolean} True if the action is installed, false otherwise
 */
async function isActionInstalledInRepository(
  actionName: string,
  workflowPath: string
): Promise<boolean> {
  try {
    // Extract the owner and repository name from the action name
    const [owner, repositoryName] = actionName.split("/");

    // Construct the path to the action repository
    const actionRepositoryPath = join(
      dirname(workflowPath),
      ".github",
      "workflows",
      "actions",
      owner,
      repositoryName
    );

    // Check if the action repository exists
    return (await fs.stat(actionRepositoryPath)).isDirectory();
  } catch (error) {
    // If the action repository does not exist, return false
    return false;
  }

/**
 * Checks all workflows in the given folders and returns an object with two arrays.
 * The first array contains all workflows that are compatible with the given enabled actions,
 * and the second array contains all workflows that are not compatible.
 *
 * @param {string[]} folders The folders to search for workflows.
 * @param {string[]} enabledActions The enabled actions in GitHub Actions.
 * @returns {Promise<WorkflowsCheckResult>} An object with two arrays, one for compatible workflows and one for incompatible workflows.
 */
export async function checkWorkflowsAgainstEnabledActions(
  folders: string[],
  enabledActions: string[]
): Promise<WorkflowsCheckResult> {
  const compatibleWorkflows: WorkflowDesc[] = [];
  const incompatibleWorkflows: WorkflowDesc[] = [];

  for (const folder of folders) {
    const files = await fs.readdir(folder);

    for (const file of files) {
      if (extname(file) === ".yml") {
        const id = basename(file, ".yml");
        const workflowPath = join(folder, file);

        const isCompatible = await isWorkflowCompatibleWithEnabledActions(
          workflowPath,
          new Set(enabledActions.map(action => action.toLowerCase()))
        );

        const workflowDesc: WorkflowDesc = { folder, id };

        if (isCompatible) {
          compatibleWorkflows.push(workflowDesc);
        } else {
          incompatibleWorkflows.push(workflowDesc);
        }
      }
    }
  }

  return {
    compatibleWorkflows,
    incompatibleWorkflows,
  };
