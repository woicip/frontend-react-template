import { SelectSearch } from "@/components/ui/select/select";

export default function SelectComponents(){
  return (
    <SelectSearch options={[
      { label: "Active", value: "active", icon: "https://www.nicepng.com/png/full/931-9312803_shopee-the-leading-e-commerce-platform-in-southeast.png" },
      { label: "Inactive", value: "inactive", icon: "https://www.nicepng.com/png/full/931-9312803_shopee-the-leading-e-commerce-platform-in-southeast.png" },
      { label: "TikTok", value: "tiktok", icon: "https://static.vecteezy.com/system/resources/thumbnails/073/154/410/small/tiktok-circle-icon-free-png.png", isDisabled: true },
      { label: "Shopee", value: "shopee", icon: "https://www.nicepng.com/png/full/931-9312803_shopee-the-leading-e-commerce-platform-in-southeast.png" },
    ]} />
  )
}