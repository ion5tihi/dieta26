import { z } from 'zod';

export type DomainValidationIssue = {
  path: string;
  message: string;
  itemId?: string;
};

export class DomainValidationError extends Error {
  readonly issues: DomainValidationIssue[];

  constructor(context: string, issues: DomainValidationIssue[]) {
    super(buildErrorMessage(context, issues));
    this.name = 'DomainValidationError';
    this.issues = issues;
  }
}

export function normalizeZodError(
  context: string,
  error: z.ZodError,
  input: unknown,
) {
  return new DomainValidationError(
    context,
    error.issues.map((issue) => ({
      path: formatPath(issue.path),
      message: formatIssueMessage(issue),
      itemId: findIssueItemId(input, issue.path),
    })),
  );
}

function buildErrorMessage(context: string, issues: DomainValidationIssue[]) {
  const details = issues
    .slice(0, 3)
    .map((issue) => `${issue.path}: ${issue.message}`)
    .join('; ');

  return `Не вдалося валідувати ${context}: ${details}`;
}

function formatPath(path: readonly (string | number | symbol)[]) {
  if (path.length === 0) {
    return '(root)';
  }

  return path
    .map((segment) =>
      typeof segment === 'symbol' ? segment.toString() : String(segment),
    )
    .join('.');
}

function formatIssueMessage(issue: z.ZodIssue) {
  if (issue.code === 'unrecognized_keys' && 'keys' in issue) {
    return `Об’єкт містить невідомі поля: ${issue.keys.join(', ')}.`;
  }

  if (issue.code === 'invalid_type') {
    return 'Значення має правильний шлях, але неправильний тип.';
  }

  if (issue.code === 'invalid_value') {
    return 'Значення не входить до дозволеного списку.';
  }

  return issue.message;
}

function findIssueItemId(
  input: unknown,
  path: readonly (string | number | symbol)[],
) {
  if (isIdentifiable(input)) {
    return readIdentifier(input);
  }

  for (let index = path.length - 1; index >= 0; index -= 1) {
    const candidate = readPath(input, path.slice(0, index + 1));

    if (isIdentifiable(candidate)) {
      return readIdentifier(candidate);
    }
  }

  return undefined;
}

function readPath(input: unknown, path: readonly (string | number | symbol)[]) {
  return path.reduce<unknown>((value, segment) => {
    if (value === null || value === undefined) {
      return undefined;
    }

    if (typeof segment === 'symbol') {
      return undefined;
    }

    if (Array.isArray(value) && typeof segment === 'number') {
      return value[segment];
    }

    if (typeof value === 'object' && segment in value) {
      return (value as Record<string | number, unknown>)[segment];
    }

    return undefined;
  }, input);
}

function isIdentifiable(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    ['id', 'slug', 'recipeId', 'productId', 'dietId', 'sourceId'].some(
      (key) => typeof (value as Record<string, unknown>)[key] === 'string',
    )
  );
}

function readIdentifier(value: Record<string, unknown>) {
  for (const key of [
    'id',
    'slug',
    'recipeId',
    'productId',
    'dietId',
    'sourceId',
  ]) {
    const identifier = value[key];

    if (typeof identifier === 'string' && identifier.length > 0) {
      return identifier;
    }
  }

  return undefined;
}
