"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";
import Login, {
  LoginFormData,
  loginSchema,
} from "@/components/authentication/Login";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/authSlice";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";

import { useSignInUser } from "@/hooks/use-auth";
import { addToast } from "@heroui/react";
import Image from "next/image";

export default function SignIn() {
  const dispatch = useDispatch();

  const { loginMutate, isPending } = useSignInUser();

  const router = useRouter();

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      name: "",
      password: "",
    },
  });

  const onLoginSubmit = (data: LoginFormData) => {
    loginMutate(data, {
      onSuccess: (res) => {
        // Set the user in Redux store
        dispatch(setUser(res.data.data));

        if (res.data.data.accounttype === "admin") {
          console.log("res.data.data.accounttype", res.data.data.accounttype);
          // Redirect to dashboard
          router.push("/dashboard");

          // Show success toast
          addToast({
            title: "Success",
            description: "Admin successfully logged in",
            color: "success",
            timeout: 3000,
            shouldShowTimeoutProgress: true,
          });
        } else {
          addToast({
            title: "",
            description: "User is not admin",
            color: "warning",
            timeout: 3000,
            shouldShowTimeoutProgress: true,
          });
        }
      },
      onError: (error) => {
        // Extract fallback-friendly error messages
        const title = error?.response?.data?.status || "Network Error";
        const description =
          error?.response?.data?.message ||
          "Something went wrong. Please try again.";

        // Show error toast
        addToast({
          title,
          description,
          color: "primary",
          timeout: 3000,
          shouldShowTimeoutProgress: true,
        });
      },
    });
  };

  // Function to generate styles with more even spacing using a grid concept
  const generateEvenlySpacedStyles = (
    count: number,
    gridX: number,
    gridY: number
  ) => {
    const styles = [];
    const cellWidth = 100 / gridX;
    const cellHeight = 100 / gridY;
    let elementIndex = 0;

    for (let y = 0; y < gridY; y++) {
      for (let x = 0; x < gridX; x++) {
        if (elementIndex >= count) break;

        // Calculate random position within the current cell
        const randomOffsetX = Math.random() * cellWidth;
        const randomOffsetY = Math.random() * cellHeight;

        const left = x * cellWidth + randomOffsetX;
        const top = y * cellHeight + randomOffsetY;

        const duration = 10 + Math.random() * 10; // Random duration between 10s and 20s

        styles.push({
          // Clamp values to prevent overflow, though overflow is hidden on parent
          top: `${Math.min(95, Math.max(5, top))}%`, // Keep within bounds slightly
          left: `${Math.min(95, Math.max(5, left))}%`, // Keep within bounds slightly
          animationDuration: `${duration}s`,
        } as React.CSSProperties);
        elementIndex++;
      }
      if (elementIndex >= count) break;
    }
    return styles;
  };

  // Define grid dimensions (e.g., 5 columns, 4 rows for 20 elements)
  const gridColumns = 5;
  const gridRows = 4;
  const totalElements = 20;
  const backgroundTextStyles = generateEvenlySpacedStyles(
    totalElements,
    gridColumns,
    gridRows
  );

  return (
    <main
      className="flex w-full h-screen overflow-hidden relative"
      style={{
        background:
          "linear-gradient(135deg, #2E2249, #7155AE, #6C2B8C, #2E2249)",
      }}
    >
      {/* Foreground Content */}
      <section className="md:w-1/2 mx-auto flex flex-col justify-center items-center relative z-10">
        <div className="flex flex-col justify-center items-center mx-auto p-10 px-20 bg-white rounded-lg shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col justify-center items-center text-center m-10 p-5">
                <div>
                  <Image
                    src="/logo main.png"
                    alt="Logo"
                    width={250}
                    height={250}
                    // className="w-30 h-30"
                  />
                </div>
                <h1 className=" text-1xl text-[#2E2249]">Care From Afar</h1>
                <h2 className="font-black text-2xl text-[#000000]">
                  Admin Login
                </h2>
              </div>
            </motion.div>
          </AnimatePresence>
          <section className="w-full flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <Login
                  form={loginForm}
                  onSubmit={onLoginSubmit}
                  loading={isPending}
                />
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </section>
    </main>
  );
}