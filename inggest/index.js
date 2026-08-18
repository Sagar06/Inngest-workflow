import { Inngest } from "inngest";

export const inngest = new Inngest({ id: "my-app" });

//my-functions

const helloAgent = inngest.createFunction(
  {
    id: "hello-agent", //when to trigger
    triggers: [
      {
        event: "sag/hello.agent",
      },
    ],
  },
  async function ({ step }) {
    await step.run("collect-user-input", async () => {
      console.log("I am running and collecting user info");
      return { name: "Sagar", lastname: "Sag" };
    });
    await step.sleep("wait-for-research", "5s");
    await step.run("notification-agent", async () => {
      console.log("This is notification");
      const zeroOrOne = Math.random() > 0.5 ? 1 : 0;
      if (zeroOrOne === 0) throw new Error("Something wnet wrong");
      console.log("Email notification went");
      step.sendEvent("green-flag");
      return { email: true };
    });
    //catch the event from different agents
    step.waitForEvent("gree-flag", async () => {});
  },
);

export const functions = [helloAgent];
