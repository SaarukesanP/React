import React, { useState } from 'react'

function Button({ text, color, size = 'medium', onClick, disabled }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`rounded-lg font-medium transition-all duration-300
            ${size === 'small' ? 'text-sm px-2 py-1' : ''}
            ${size === 'medium' ? 'text-base px-4 py-2' : ''}
            ${size === 'large' ? 'text-lg px-8 py-3' : ''}
            ${color === 'primary' ? 'bg-blue-500 hover:bg-blue-600 text-white' : ''}
            ${color === 'secondary' ? 'bg-gray-500 hover:bg-gray-600 text-white' : ''}
            ${color === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white' : ''}
            ${color === 'success' ? 'bg-green-500 hover:bg-green-600 text-white' : ''}
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
            {text}
        </button>
    )
}

function BasicProps() {
    const [clickCount, setClickCount] = useState(0);
    return (
        <section className='p-8 bg-white rounded-xl shadow-2xl'>
            <h2 className=''>BasicProps</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore ratione non odio excepturi mollitia dolorem sit, nulla impedit consequatur iusto.</p>
            <div className='space-y-4'>
                <h3 className='mt-4 text-xl font-bold'>Different Colours</h3>
                <div className='flex flex-wrap gap-3'>
                    <Button
                        text="Primary Button"
                        color="primary"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                    <Button
                        text="Secondary Button"
                        color="secondary"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                    <Button
                        text="Danger Button"
                        color="danger"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                    <Button
                        text="Success Button"
                        color="success"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                </div>
            </div>
            <div className='space-y-4'>
                <h3 className='mt-4 text-xl font-bold'>Different Sizes</h3>
                <div className='flex flex-wrap gap-3'>
                    <Button
                        text="Small Button"
                        color="primary"
                        size="small"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                    <Button
                        text="Medium Button"
                        color="primary"
                        size="medium"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                    <Button
                        text="Large Button"
                        color="danger"
                        size="large"
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                </div>
            </div>
            <div className='space-y-4'>
                <h3 className='mt-4 text-xl font-bold'>Disable</h3>
                <div className='flex flex-wrap gap-3'>
                    <Button
                        text="Active Button"
                        color="primary"
                        disabled={false}
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                    <Button
                        text="Disabled Button"
                        color="primary"
                        disabled={true}
                        onClick={() => setClickCount(clickCount + 1)}
                    />
                </div>
            </div>
            <div>
                <h3 className='mt-3'>Clicked count : {clickCount}</h3>
            </div>
        </section>
    )
}

export default BasicProps