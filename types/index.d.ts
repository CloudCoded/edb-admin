import { SVGProps } from "react";
import { Key } from "@react-types/shared";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

interface EdbAdminUser {
  address: string;
  admin: string;
  city: string;
  class: string;
  email: string;
  first_name: string;
  geolocation: string;
  id: string;
  last_name: string;
  otp: null;
  password: string;
  state: string;
  status: string;
  username: string;
  token: string;
}

interface EdbAdminUserState {
  timestamp: number;
  // id: string;
  userData: VLiteUser | null;
}
