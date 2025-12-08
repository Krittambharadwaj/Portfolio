import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function Contact() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log(values);
      setIsLoading(false);
      toast({
        title: "Message sent!",
        description: "I'll get back to you as soon as possible.",
      });
      form.reset();
    }, 2000);
  }

  return (
    <div className="container max-w-6xl pt-32 pb-20 mx-auto px-6">
      <div className="grid gap-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-8">
            LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-cyan-400">CONNECT</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Have a project in mind? Looking for a creative partner? 
            Drop me a line and let's build something extraordinary together.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:border-neon-blue group-hover:text-neon-blue transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Email</h3>
                <p className="text-gray-400">hello@creative.dev</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 group">
              <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:border-neon-blue group-hover:text-neon-blue transition-all">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Phone</h3>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 group">
              <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:border-neon-blue group-hover:text-neon-blue transition-all">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Location</h3>
                <p className="text-gray-400">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative p-8 md:p-12 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-purple-500/5 rounded-3xl -z-10" />
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="John Doe" 
                        {...field} 
                        className="bg-black/40 border-white/10 focus:border-neon-blue text-white h-12" 
                      />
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
                    <FormLabel className="text-white">Email</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="john@example.com" 
                        {...field} 
                        className="bg-black/40 border-white/10 focus:border-neon-blue text-white h-12" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Message</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell me about your project..." 
                        {...field} 
                        className="bg-black/40 border-white/10 focus:border-neon-blue text-white min-h-[150px]" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 text-lg font-bold bg-neon-blue text-black hover:bg-white hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Message"} 
                {!isLoading && <Send className="w-5 h-5 ml-2" />}
              </Button>
            </form>
          </Form>
        </motion.div>
      </div>
    </div>
  );
}
