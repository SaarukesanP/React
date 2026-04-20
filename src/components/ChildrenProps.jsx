
function Card({children, title, color='blue'}){
    const colorClasses = {
        green: 'border-green-500 bg-green-500',
        blue: 'border-blue-500 bg-blue-500',
        purple: 'border-purple-500 bg-purple-500',
        red: 'border-red-500 bg-red-500'
    };

    return(
        <div className={`border-l-4 ${colorClasses[color]} p-6 rounded-lg shadow-md`}>
            {title && <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>}
            <div className="text-gray-700">
                {children}
            </div>
        </div>
    )
}

function Container({children, layout = 'vertical'}){
    const layoutClasses = {
        vertical: "flex flex-col space-y-4",
        horizontal: "flex flex-row flex-wrap gap-4",
        grid: "grid grid-cols-1 md:grid-cols-2 gap-4"
    }

    return(
        <div className={layoutClasses[layout]}>
            {children}
        </div>
    )
}


function ChildrenProps() {
  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
        <h2 className=''>Childern Props</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore ratione non odio excepturi mollitia dolorem sit, nulla impedit consequatur iusto.</p>
        <div className="space-y-6">
            <div>
                <h3>Card Component with children</h3>
                <Container layout="grid">
                    <Card title="User Profile" color="blue">
                        <p className="mb-2">
                            <strong>Name:</strong> Bruce Wyne
                        </p>
                        <p className="mb-2">
                            <strong>Email:</strong> bruce@gmail.com
                        </p>
                        <p className="mb-2">
                            <strong>Role:</strong> batman
                        </p>
                    </Card>
                    <Card title="Statistic Profile" color="green">
                        <p className="mb-2">
                            <strong>Name:</strong> Mark Rufallo
                        </p>
                        <p className="mb-2">
                            <strong>Email:</strong> mark@gmail.com
                        </p>
                        <p className="mb-2">
                            <strong>Role:</strong> Hulk
                        </p>
                        <button className="px-6 py-2 bg-amber-200 rounded-2xl">Submit</button>
                    </Card>
                </Container>
            </div>
        </div>
    </section>

  )
}

export default ChildrenProps