import React from 'react'
import HumbugerMenu from '../component/humbugerMenu/page'
import Footer from '../layouts/Footer/page'
import Header from '../layouts/Header/page'
import Page from '../component/Page/Page'
export default function TermsConditions() {
    return (
        <>
            <Header />
            <main>

                <section className="checkoutherosection">
                    <div className="container">
                        <h1 className="text-center text-white">Terms & Conditions</h1>
                    </div>
                </section>
                 <Page type="terms_of_service" />

                <HumbugerMenu />
            </main>

            <Footer />
        </>
    )
}
