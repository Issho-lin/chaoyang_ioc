import Image from "next/image"

const ParkPage: React.FC = () => {
    return (
        <div>
            <Image src="/images/demo/park.png" alt="" width={1920} height={500} />
            <Image src="/images/demo/park2.png" alt="" width={1920} height={500} />
        </div>
    )
}
export default ParkPage