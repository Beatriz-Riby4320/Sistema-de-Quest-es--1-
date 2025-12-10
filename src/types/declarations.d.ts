declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.svg";
declare module "figma:asset/*";

declare module "*.png" {
  const value: string;
  export default value;
}