import { Accordion } from "@/components/ui/accordion/accordion";

export default function Index() {
  return (
    <Accordion datalist={[
      {
        title: "What makes this product different from competitors?",
        content: "It depends."
      },
      {
        title: "How long does setup take?",
        content: "It depends."
      },
      {
        title: "Can I integrate this with my existing tools?",
        content: "It depends."
      },
      {
        title: "What's included in the free plan?",
        content: "It depends."
      },
    ]} />
  )
}