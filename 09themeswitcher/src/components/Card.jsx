function Card() {
    return (
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
                <img
                    className="p-8 rounded-t-lg"
                    src="https://flowbite.com/docs/images/products/apple-watch.png"
                    alt="product"
                />
            </a>

            <div className="px-5 pb-5">
                <a href="#">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                        Apple Watch Series 7
                    </h5>
                </a>

                <div className="flex items-center mt-2.5 mb-5">
                    <span className="text-yellow-400">★★★★★</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded ms-3">
                        5.0
                    </span>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        $599
                    </span>

                    <button className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5">
                        Add to cart
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card