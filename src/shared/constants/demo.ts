export type DemoCredentials = {
  nationalCode: string;
  password: string;
};

const DEMO_DEFAULTS: DemoCredentials = {
  nationalCode: "1330011104",
  password: "password",
};

export function readDemoCredentials(): DemoCredentials {
  return {
    nationalCode:
      process.env.DEMO_NATIONAL_CODE?.trim() || DEMO_DEFAULTS.nationalCode,
    password: process.env.DEMO_PASSWORD || DEMO_DEFAULTS.password,
  };
}
