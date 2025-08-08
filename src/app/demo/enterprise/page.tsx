import Image from "next/image"

const EnterprisePage: React.FC = () => {
    return (
        <div>
            <Image src="/images/demo/enterprise.png" alt="" width={1920} height={500} />
            <Image src="/images/demo/enterprise2.png" alt="" width={1920} height={500} style={{ marginLeft: -2 }}/>
        </div>
    )
}
export default EnterprisePage