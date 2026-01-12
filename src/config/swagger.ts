interface SwaggerInterface {
  readonly title: string;
  readonly description: string;
  readonly version: string;
}

export const swaggerConfig: SwaggerInterface = {
  title: 'Student Management',
  description: 'Student Management',
  version: 'v1',
};
