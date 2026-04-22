export default function Hero() {
    return (
        <div className="bg-[url('https://files.hubhopper.com/studio-assets/images/2025-12-17/Hero-img.svg')] bg-cover bg-center h-screen w-full relative">
            
            <div className=' absolute top-1/4 left-1/8'>
                
                <div class="flex items-center gap-x-1 text-white">
                    <span class="absolute inset-0" aria-hidden="true">
                        </span>
                        <div class="flex -space-x-1">
                            <dt class="sr-only">Commenters</dt>
                            <dd><img alt="Kristin Watson" src="https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?ixlib=rb-1.2.1&amp;ixid=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=facearea&amp;facepad=2&amp;w=256&amp;h=256&amp;q=80" class="size-6 rounded-full bg-gray-50 border"></img></dd>
                            <dd><img alt="Tom Cook" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&amp;ixid=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=facearea&amp;facepad=2&amp;w=256&amp;h=256&amp;q=80" class="size-6 rounded-full bg-gray-50 border"></img></dd>
                            <dd><img alt="Emily Selman" src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&amp;ixid=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=facearea&amp;facepad=2&amp;w=256&amp;h=256&amp;q=80" class="size-6 rounded-full bg-gray-50 border"></img></dd>
                        </div>
                        <h6 className=" text-white"> Join our growing community of <span className=" text-purple-700">40k+ Creators.</span></h6>
                </div>
                
                <h1 className='text-balance text-5xl font-medium tracking-tight text-white sm:text-[70px] mt-4'>
                    {" "}
                    Best Platform to <span className=" text-purple-800">distribute Video and Audio</span> podcast effectively
                </h1>
                
                <p className="mt-6 text-lg/8 text-gray-300 tracking-light text-balance w-[70%]">
                Hubhopper helps you launch on 15+ platforms in just 5 minutes! Build, track, and grow your podcast with the help of our easy-to-use free podcast software.
                </p>
                
                <div className="flex gap-4">
                <button className="mt-8 bg-purple-800 text-white px-4 py-2 rounded-md w-[150px] h-[50px]">Get Started</button>
                <button className="mt-8 bg-white text-purple-800 px-4 py-2 rounded-md w-[150px] h-[50px]">Book a Call</button>
                </div>

                <p className="mt-6 text-lg/8 text-gray-300 tracking-light text-balance w-[70%]">Or <span className=" text-purple-800">
                    Get started for free</span>
                </p>

                <img src="https://files.hubhopper.com/studio-assets/images/2025-12-17/Ratings-03.png" alt="" className="mt-2 w-[30%]"/>

            </div>
        </div>

    )
}
