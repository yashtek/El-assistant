"use client"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { z } from "zod"
import { Field, FieldError } from "@/components/ui/field"

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
})

const ChatInput = ({ onSend }: { onSend: (msg: string) => void }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  })

  function onSubmit(data: z.infer<typeof formSchema>) {
    onSend(data.message)
    form.reset()
  }

  return (
    <div className="border-t border-border bg-background px-4 py-4">
      <div className="mx-auto max-w-3xl">
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
          <Controller
            name="message"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="flex-1">
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <Input
                    {...field}
                    id="chat-input"
                    aria-invalid={fieldState.invalid}
                    placeholder="What is on your mind?"
                    autoComplete="off"
                    className="w-full "
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              </div>
            )}
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={form.formState.isSubmitting}
          >
            <Send  size={40} />
          </Button>
        </form>
      </div>
    </div>
  )
}

export default ChatInput
