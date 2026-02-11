/**
 * Type declarations for HiveMindSessionManager
 * Prevents TypeScript from inferring types through the JS -> better-sqlite3 chain
 * which triggers a compiler crash (Debug Failure in overload resolution)
 */

export class HiveMindSessionManager {
  constructor(hiveMindDir?: string | null);

  initializeDatabase(): Promise<void>;
  ensureInitialized(): Promise<void>;
  initializeInMemoryFallback(): void;
  ensureDirectories(): void;
  initializeSchema(): void;
  runMigrations(): void;

  createSession(
    swarmId: string,
    swarmName: string,
    objective: string,
    metadata?: Record<string, any>,
  ): Promise<string>;

  saveCheckpoint(
    sessionId: string,
    checkpointName: string,
    checkpointData: any,
  ): Promise<string>;

  getActiveSessions(): Promise<any[]>;
  getSession(sessionId: string): Promise<any | null>;
  pauseSession(sessionId: string): Promise<boolean>;
  resumeSession(sessionId: string): Promise<any>;
  completeSession(sessionId: string): boolean;
  archiveSessions(daysOld?: number): Promise<number>;

  logSessionEvent(
    sessionId: string,
    logLevel: string,
    message: string,
    agentId?: string | null,
    data?: any,
  ): Promise<void>;

  getSessionLogs(sessionId: string, limit?: number, offset?: number): any[];
  updateSessionProgress(sessionId: string, completionPercentage: number): Promise<void>;
  generateSessionSummary(sessionId: string): any | null;
  exportSession(sessionId: string, exportPath?: string | null): Promise<string>;
  importSession(importPath: string): Promise<string>;

  addChildPid(sessionId: string, pid: number): boolean;
  removeChildPid(sessionId: string, pid: number): boolean;
  getChildPids(sessionId: string): Promise<number[]>;
  stopSession(sessionId: string): Promise<boolean>;
  getActiveSessionsWithProcessInfo(): Promise<any[]>;
  cleanupOrphanedProcesses(): number;
  close(): void;
}

export default HiveMindSessionManager;
