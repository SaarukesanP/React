import { useRef, forwardRef } from "react"

// Imput component that accept a ref prop

const CustomInput = forwardRef(({ label, palceholder, className }, ref) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        ref={ref}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${className}`}
        type="text" />
    </div>
  )
})

CustomInput.displayName = 'CustomInput'


function RefProps() {
  const inputRef = useRef(null)
  const secondInputRef = useRef(null)

  const focusInput = () => {
    inputRef.current?.focus();
  }

  const getInputvalue = () => {
    if (inputRef.current) {
      alert(`Input value: ${inputRef.current.value}`)
    }
  }

  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }

  const focusSecondInput = () => {
    secondInputRef.current?.focus();
  }

  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
      <h2>Ref Props</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo nesciunt amet maiores ratione blanditiis sint dignissimos pariatur error consequuntur fuga.</p>

      <div>
        <div>
          <h3>Try it out</h3>
          <CustomInput
            ref={inputRef}
            label="First Input with ref"
            palceholder="Type something"
          />
          <CustomInput
            ref={secondInputRef}
            label="Second Input with ref"
            palceholder="Type something else...."
          />

          <div className="flex flex-wrap gap-3 mt-4">
            <button className="px-4 py-2 bg-amber-600 text-amber-50 rounded-lg"
              onClick={focusInput}>Focus first input
            </button>
            <button className="px-4 py-2 bg-amber-600 text-amber-50 rounded-lg"
              onClick={focusSecondInput}>Focus Second input
            </button>
            <button className="px-4 py-2 bg-amber-600 text-amber-50 rounded-lg"
              onClick={getInputvalue}>Get Input
            </button>
            <button className="px-4 py-2 bg-amber-600 text-amber-50 rounded-lg"
              onClick={clearInput}>Clear
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default RefProps