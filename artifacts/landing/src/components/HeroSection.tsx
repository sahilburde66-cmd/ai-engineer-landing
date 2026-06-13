import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  emailAddress: z.string().email("Valid email is required"),
  phoneNumber: z.string().min(7, "Phone number is required"),
  college: z.string().min(2, "College / Institution is required"),
  department: z.string().min(2, "Department is required"),
  specialization: z.string().min(2, "Specialization is required"),
  learningGoal: z.string().min(10, "Please describe your learning goal"),
  budgetRange: z.string().min(1, "Please select a budget range"),
  courseRequest: z.string().min(2, "Course request is required"),
});

type FormValues = z.infer<typeof formSchema>;

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwfcmeCdH2XteSNTjbx7ZK8TINcpPdt0ZtzN5OYW16vDobJ_NnMK3ExZdB7DB5iYGdr7w/exec";

const techBadges = ["Python", "LangChain", "OpenAI", "HuggingFace", "Pinecone", "NumPy"];

export function HeroSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      emailAddress: "",
      phoneNumber: "",
      college: "",
      department: "",
      specialization: "",
      learningGoal: "",
      budgetRange: "",
      courseRequest: "AI Engineering Bootcamp",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(values),
        mode: "no-cors",
      });
      setSubmitted(true);
      toast.success("Application submitted! We'll reach out shortly.");
      form.reset();
    } catch {
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-10"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(37,99,235,0.15) 0%, transparent 60%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/8 text-primary text-xs font-semibold tracking-wider uppercase">
              ✦ AI Engineering Bootcamp ✦
            </span>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight mb-4 text-foreground">
              Professional
              <br />
              <span className="text-primary">Mentorship</span>
              <br />
              Program
            </h1>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed max-w-lg">
              From Python Basics to Production AI Applications — a structured
              4-week bootcamp by{" "}
              <span className="font-semibold text-foreground">
                AI & Data Career Development Centre
              </span>
              .
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-4 mb-8">
              {[
                { value: "4", label: "Weeks" },
                { value: "12", label: "Modules" },
                { value: "12+", label: "Projects" },
                { value: "20", label: "Max Batch" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center bg-white border border-border rounded-xl px-5 py-3 shadow-sm"
                >
                  <span className="text-2xl font-bold text-primary">{s.value}</span>
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2">
              {techBadges.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-primary/8 border border-primary/20 text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — enrollment form */}
          <motion.div
            id="enroll"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="bg-white border border-border rounded-2xl shadow-xl p-6 md:p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <CheckCircle2 className="w-14 h-14 text-green-500" />
                <h3 className="text-xl font-bold text-foreground">Application Received!</h3>
                <p className="text-muted-foreground max-w-xs">
                  Thank you for applying. Our team at ADCDC will reach out to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm text-primary hover:underline mt-2"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <h2 className="text-xl font-bold text-foreground">Apply for the Program</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Limited to 20 students per batch. Fill in your details below.
                  </p>
                </div>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Rahul Sharma" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="emailAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="rahul@example.com" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phoneNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="9876543210" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="college"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">College / Institution *</FormLabel>
                            <FormControl>
                              <Input placeholder="IIT Bombay" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="department"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Department *</FormLabel>
                            <FormControl>
                              <Input placeholder="Computer Science" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="specialization"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Specialization *</FormLabel>
                            <FormControl>
                              <Input placeholder="Data Science" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="learningGoal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium">Learning Goal *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="I want to build production AI systems and transition into AI engineering..."
                              className="text-sm min-h-[70px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="budgetRange"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Budget Range *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-9 text-sm">
                                  <SelectValue placeholder="Select budget" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Under ₹10,000">Under ₹10,000</SelectItem>
                                <SelectItem value="₹10,000 – ₹20,000">₹10,000 – ₹20,000</SelectItem>
                                <SelectItem value="₹20,000 – ₹50,000">₹20,000 – ₹50,000</SelectItem>
                                <SelectItem value="₹50,000+">₹50,000+</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="courseRequest"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium">Course Request *</FormLabel>
                            <FormControl>
                              <Input placeholder="AI Engineering Bootcamp" className="h-9 text-sm" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-11 text-sm font-semibold bg-primary hover:bg-primary/90 text-white mt-1"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </Button>
                  </form>
                </Form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
