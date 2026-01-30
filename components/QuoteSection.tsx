
import React from 'react';

const QuoteSection: React.FC = () => {
  return (
    <section className="w-full py-12 px-6 lg:px-40">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative rounded-[40px] overflow-hidden aspect-[21/9] lg:aspect-[3/1] flex items-center">
          <img 
            className="absolute inset-0 w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCdOr4oIm4DYHW7wvwdaa1r8Cmwe2IvhTkF5gtJrPTiQQDshYl85T_5920sLp145X0UYZCN8cU7EhzyUOGjGpoqBkrW7w_qoLMnQeyYiSYA_zmD_Wx9FpOThD04ixWJjL-H8sMJJja8G65iE7tRXpiBqN69UkN2SrYVtQHX_-JV_-32_yzTlw4W63z9STtEOtDy7WcfaB30s69Ij0sCauLmSIzIxMkRoyBTJEFrm47CDO6oxEB_8R7j6fo3zlw5k0ae81dj18rXnY" 
            alt="Energy background" 
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
          
          <div className="relative z-10 px-12 lg:px-24 flex flex-col lg:flex-row items-center justify-between w-full gap-10">
            <div className="text-white max-w-2xl text-center lg:text-left">
              <h4 className="text-3xl lg:text-4xl font-black mb-6 italic leading-snug">
                &ldquo;我們不只是在送餐，我們是在繪製城市的脈動。&rdquo;
              </h4>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <span className="w-10 h-[2px] bg-primary"></span>
                <p className="text-lg opacity-80 font-bold">CatDogDAO 核心貢獻者</p>
              </div>
            </div>

            <div className="flex items-center -space-x-8">
              <div className="w-20 h-20 rounded-full border-4 border-primary overflow-hidden shadow-2xl relative z-30">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuApcpZhcx1qxJjkvoJ-tXixLoTD9xYagWZP1e-3BAm-ihLGd-BC_ilmZz-UCYGlutsT2peufWaBmzIySK1Iql5n31mENBLOONsvywwtMhlJSaUTa0F4Rtk8vPhr6bRakwJxvt9QIJgtUTNTGY-bS5GEk97tTCx_I4zlDiDNcydtGwedyij9II8jmh7x6cPGy35CliGT1_co5VvNVYf97DgaxHoGphz6sgXMAnMGLfrjMpglUBz_taaVOcIou9cT8jNDEI3-DHhLc2Q" 
                  alt="Member 1" 
                />
              </div>
              <div className="w-20 h-20 rounded-full border-4 border-secondary overflow-hidden shadow-2xl relative z-20">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiByG6vhOb5UKlyHqgV5Pkv8xd8xB9rAXtY174LZ4XeNsibqlZlgIbUPPIN1MH1ebhVum2RCyVbi9QGcJ6oHzu3iaCVEt4o-1cBPqJoFzQGO3QunxusK11pn7mJQoDDPDtNhrA2qoLUeF8q44b_HTreJgiFDf6HXb2BOK_bTMYx8WGXfDCbPap-k6EGU_GZ13E93fLD7b49oXOPjKB2fWOwv-j5y6RrvqRzglVhUYbp50Gfv9ojgy1nZVum_185SyzrpiHaUjWbTc" 
                  alt="Member 2" 
                />
              </div>
              <div className="w-20 h-20 rounded-full border-4 border-white/20 bg-black/50 flex items-center justify-center relative z-10 backdrop-blur-xl">
                <span className="text-sm font-black text-white">+500</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
