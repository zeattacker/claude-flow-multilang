/**
 * Type declarations for Advanced Serializer
 * Prevents TypeScript compiler crash during emit
 * (Debug Failure in overload resolution with Error constructor)
 */

export class AdvancedSerializer {
  constructor(options?: Record<string, any>);
  serialize(value: any, context?: { depth: number; seen: WeakSet<object> }): string;
  deserialize(serialized: string): any;
}

export class SerializationError extends Error {
  details: Record<string, any>;
  constructor(message: string, details?: Record<string, any>);
}

export class DeserializationError extends Error {
  details: Record<string, any>;
  constructor(message: string, details?: Record<string, any>);
}

export class SessionSerializationError extends SerializationError {
  constructor(message: string, details?: Record<string, any>);
}

export class SessionDeserializationError extends DeserializationError {
  constructor(message: string, details?: Record<string, any>);
}
