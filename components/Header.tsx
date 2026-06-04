import Image from "next/image"

const Header = () => {
  return (
    <div className="flex items-center gap-3 bg-blue-600 text-white p-4">
      <Image
        src="/logo-white.png"
        alt="ABIS Logo"
        width={0}
        height={0}
        sizes="100vw"
        style={{ width: '120px', height: 'auto' }} // Set your desired width here
        priority
      />
      <h1 className="text-xl font-bold items-center justify-center">ABIS SAP</h1>
    </div>
  )
}

export default Header

