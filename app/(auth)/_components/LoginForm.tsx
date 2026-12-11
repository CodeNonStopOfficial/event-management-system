"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { Facebook, Google } from "@/utils/svgl-icons/icons";
import { Loader } from "lucide-react";
import { useTransition } from "react";

export default function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [faceIsPanding, startTransitonFace] = useTransition();

  function handleLoginFn() {
    startTransition(async () => {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        fetchOptions: {
          onSuccess: () => {
            toast.add({
              type: "sucess",
              title: "Login Successfully",
            });
          },
          onError: () => {
            toast.add({
              type: "error",
              title: "Google Login Error...?",
            });
          },
        },
      });
    });
  }
  // function handleLoginWithFacebook() {
  //   startTransitonFace(async () => {
  //     await authClient.signIn.social({
  //       provider: "facebook",
  //       callbackURL: "/",
  //       fetchOptions: {
  //         onSuccess: () => {
  //           toast.add({
  //             type: "success",
  //             title: "Login Successfully",
  //           });
  //         },
  //         onError: () => {
  //           toast.add({
  //             type: "error",
  //             title: "Facebook Login Error...?",
  //           });
  //         },
  //       },
  //     });
  //   });
  // }
  function handleLoginWithFacebook() {
  startTransitonFace(async () => {
    await authClient.signIn.social({
      provider: "facebook",
      callbackURL: "/",
      errorCallbackURL: "/login",

      fetchOptions: {
        onError: (ctx) => {
          console.error("Facebook OAuth Error:", ctx.error);

          toast.add({
            type: "error",
            title: "Facebook Login Failed",
          });
        },
      },
    });
  });
}
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md space-y-6 rounded-xl border p-8 shadow-lg">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Welcome to <span className="text-red-700">Event</span>Zoon
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Welcome back! Please login to your account.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button onClick={handleLoginFn} className="w-full px-4 py-4.5">
            {isPending ? (
              <>
                <Loader className="size-4 animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <>
                <Google />
                <span className="font-light">Continue with Google</span>
              </>
            )}
          </Button>

          <Button
            onClick={handleLoginWithFacebook}
            variant="outline"
            className="w-full px-4 py-4.5"
          >
            {faceIsPanding ? (
              <>
                <Loader className="size-4 animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <>
                <Facebook />
                <span className="text-sm">Continue with Facebook</span>
              </>
            )}
          </Button>
        </div>

        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <a href="/register" className="font-semibold text-blue-600">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
