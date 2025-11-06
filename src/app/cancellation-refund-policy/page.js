import React from 'react'
import HumbugerMenu from '../component/humbugerMenu/page'
import Footer from '../layouts/Footer/page'
import Header from '../layouts/Header/page'
import Page from '../component/Page/Page'
export default function CancellationRefundPolicy() {
    return (
        <>
            <Header />
            <main>

                <section className="checkoutherosection">
                    <div className="container">
                        <h1 className="text-center text-white">Cancellation and Refund Policy</h1>
                    </div>
                </section>
                <Page type="refund_policy" />

                <HumbugerMenu />
            </main>

            <Footer />
        </>
    )
}
