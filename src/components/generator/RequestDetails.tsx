import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useShallow } from 'zustand/react/shallow';
import { UserPrivacyDetails } from '@shared/types';
import { useGeneratorStore } from '@/store/generator-store';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';
const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().optional(),
  requestType: z.enum(["DELETE", "ACCESS", "BOTH"] as const),
});
export function RequestDetails() {
  const userDetails = useGeneratorStore(useShallow(s => s.userDetails));
  const setUserDetails = useGeneratorStore(s => s.setUserDetails);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: userDetails ?? {
      fullName: "",
      email: "",
      address: "",
      requestType: "BOTH",
    },
  });
  // Keep store in sync on change, but only if valid
  React.useEffect(() => {
    const subscription = form.watch((value) => {
      const { fullName, email } = value;
      // Basic check before updating store to avoid spamming
      if (fullName && email) {
        setUserDetails(value as UserPrivacyDetails);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, setUserDetails]);
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-bold">Personal Information</h2>
        <p className="text-muted-foreground text-sm">
          Enter the details companies will use to verify your identity. This data stays in your browser.
        </p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Legal Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="john@example.com" type="email" {...field} />
                    </FormControl>
                    <FormDescription>
                      Use the email associated with your accounts.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Physical Address (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="123 Privacy St, Secure City" {...field} />
                    </FormControl>
                    <FormDescription>
                      Required by some data brokers for identity matching.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="requestType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Type of Request</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0 border p-3 rounded-lg hover:bg-accent transition-colors">
                          <FormControl>
                            <RadioGroupItem value="DELETE" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer flex-1">
                            <span className="font-semibold">Delete My Data</span>
                            <p className="text-xs text-muted-foreground mt-0.5">Remove my information from your systems (GDPR Art 17 / CCPA 1798.105)</p>
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 border p-3 rounded-lg hover:bg-accent transition-colors">
                          <FormControl>
                            <RadioGroupItem value="ACCESS" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer flex-1">
                            <span className="font-semibold">Access My Data</span>
                            <p className="text-xs text-muted-foreground mt-0.5">Show me what data you have collected about me (GDPR Art 15 / CCPA 1798.110)</p>
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 border p-3 rounded-lg hover:bg-accent transition-colors">
                          <FormControl>
                            <RadioGroupItem value="BOTH" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer flex-1">
                            <span className="font-semibold">Access & Delete</span>
                            <p className="text-xs text-muted-foreground mt-0.5">Request a copy of my data, then delete it</p>
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}