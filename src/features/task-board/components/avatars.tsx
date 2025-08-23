import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui'

export const Avatars = () => {
  return (
    <>
      <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
        <Avatar>
          <AvatarImage
            src="https://textur.gas-kvas.com/uploads/posts/2024-10/textur-gas-kvas-com-zepx-p-tekstura-fon-serii-odnotonnii-3.jpg"
            alt="member-1"
          />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://textur.gas-kvas.com/uploads/posts/2024-10/textur-gas-kvas-com-zepx-p-tekstura-fon-serii-odnotonnii-3.jpg"
            alt="member-2"
          />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://textur.gas-kvas.com/uploads/posts/2024-10/textur-gas-kvas-com-zepx-p-tekstura-fon-serii-odnotonnii-3.jpg"
            alt="member-3"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
      </div>
    </>
  )
}
