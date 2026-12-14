// Geometry recipes used by Highlands. All positions in centimetres.
// Hanging whorls fork near the tips, with a lighter frost line on the upper face.
UStaticMesh* Fir(UMaterialInterface* Mat,bool Frost)
{
    FShape M(3900);
    Ring Last,Row;
    for (int J=0;J<=10;++J)
    {
        const float H=J*.1f;
        for (int I=0;I<13;++I)
        {
            const float A=-Tau*I/13;
            const V Dir=Ray(A);
            const float R=(J ? 36-33*H : 62)*(1+.11f*FMath::Sin(I*5.f+H));
            Row.Add(M.Point(Dir*R+V(H*9,-H*8,H*990-56),Mix(Dye(0x2c2728),Dye(0x926443),I%3*.36f),Dir));
        }
        M.Join(Last,Row);
    }
    FRandomStream G(Frost ? 704 : 250);
    for (int Layer=0;Layer<10;++Layer)
    {
        const float U=Layer*.1f;
        const int Count=12-Layer/2;
        for (int Branch=0;Branch<Count;++Branch)
        {
            const float A=Tau*Branch/Count+Layer*2.38f;
            const V D=Ray(A),Side(-D.Y,D.X,0);
            const V Base(8*U,-6*U,396+581*U+G.FRandRange(-17,22));
            const float Span=G.FRandRange(.81f,1.16f)*(241-175*U);
            const C Shadow=Dye(Frost ? 0x162c40 : 0x112e29);
            const C Leaf=Dye(Frost ? 0x47848b : 0x4b9355);
            Ring Prev;
            for (int J=0;J<7;++J)
            {
                Ring Edge;
                const float T=J/6.f;
                const float Width=(J==6 ? 1.f : (J==0 ? 5.f : (J%2 ? .324f : .227f)*Span*(1.13f-T*.51f)));
                const float Arch=Span*(.19f*FMath::Sin(3*T)-.37f*T)+57*U*T;
                const V P=Base+D*(Span*T)+Up*Arch;
                for (int S=-1;S<=1;++S)
                {
                    const float Tilt=FMath::Abs(S)*Width*.61f;
                    const V N=(Up+Side*S*.55f+D*(T-.22f)).GetSafeNormal();
                    C Tint=Mix(Shadow,Leaf,.16f+T*.6f+S*.08f+G.FRand()*.16f);
                    if (Frost) Tint=Mix(Tint,Dye(0xd5e4e9),FMath::Clamp(U+T-.41f-.28f*FMath::Abs(S),0.f,1.f));
                    else if (T>.91f) Tint=Mix(Tint,Dye(0xcadc70),U*.69f);
                    Edge.Add(M.Point(P+Side*Width*S-Up*Tilt,Tint,N));
                }
                if (J)
                    for (int B=0;B<2;++B)
                    {
                        M.Triangle(Prev[B],Prev[B+1],Edge[B]);
                        M.Triangle(Prev[B+1],Edge[B+1],Edge[B]);
                        M.Triangle(Prev[B],Edge[B],Prev[B+1]);
                        M.Triangle(Prev[B+1],Edge[B],Edge[B+1]);
                    }
                Swap(Prev,Edge);
            }
        }
    }
    return M.Finish(Mat);
}

UStaticMesh* Torrent(UMaterialInterface* Mat)
{
    FShape M(3800);
    Ring Prev;
    for (int J=-89;J<=89;++J)
    {
        Ring Row;
        const float Y=55.f*J;
        const float X=float(Terrain::RiverX(Y));
        for (int I=-9;I<=9;++I)
        {
            const float T=I/9.f;
            const float F=FMath::Sin(.013f*Y+4.f*T)+.35f*FMath::Sin(.038f*Y-8.f*T);
            V P(X+T*396,Y,300.6f+F*.73f);
            C Tint=Mix(Dye(0x075967),Dye(0x48b9aa),.27f+T*T+.16f*F);
            Tint=Mix(Tint,Dye(0xe0fff2),FMath::SmoothStep(.98f,1.34f,F)*.77f);
            Row.Add(M.Point(P,Tint,V(.04f*F,.02f*F,1).GetSafeNormal()));
            if (J>-89 && I>-9)
            {
                const int L=I+8;
                M.Triangle(Prev[L],Row[L],Prev[L+1]);
                M.Triangle(Prev[L+1],Row[L],Row[L+1]);
            }
        }
        Swap(Prev,Row);
    }
    return M.Finish(Mat);
}

// A roof of layered stone runs from Moonwood to the river. Both the inside
// and the outside are modeled. The vault is open at either end.
UStaticMesh* Vault(UMaterialInterface* Mat)
{
    FShape M(4600);
    Ring Prev,Row;
    for (int J=0;J<=33;++J)
    {
        const float T=J/33.f;
        const float X=-14120-1540*T;
        const float Ground=float(Terrain::Height(FVector(X,0,0)));
        for (int I=0;I<82;++I)
        {
            const bool Outside=I>40;
            const float A=UE_PI*(Outside ? 81-I : I)/40.f;
            const float Y=FMath::Cos(A),Z=FMath::Sin(A);
            const V N=V(.04f,Y,Z)*(Outside ? 1.f : -1.f);
            const float Edge=FMath::SmoothStep(.35f,.5f,FMath::Abs(T-.5f));
            const float Flutes=FMath::Sin(A*14+T*7)+.61f*FMath::Cos(A*23-T*38)+.44f*FMath::Sin(T*141);
            const float R=Outside ? 1100-211*Edge+Flutes*59 : 570+Flutes*23+Edge*34;
            const V P(X+Edge*(FMath::Sin(A*7)*63+Flutes*25),R*Y,Ground-141+Z*R*1.19f);
            const float Band=.5f+.23f*FMath::Sin(P.Z*.047f+2*T)+.26f*FMath::Cos(T*18+A);
            C Stone=Mix(Dye(0x2d3343),Dye(0x866e61),Band+.12f*Flutes);
            if (Outside) Stone=Mix(Stone,Dye(0x55743c),FMath::SmoothStep(.69f,1.f,Z));
            else Stone=Mix(Stone,Dye(0x1d777e),.17f+.24f*Flutes);
            Row.Add(M.Point(P,Stone,N.GetSafeNormal()));
        }
        for (int A=0;A<41;++A) Swap(Row[A],Row[81-A]);
        M.Join(Prev,Row);
    }
    // Cover the exposed thickness at both mouths with faceted annular rims.
    for (int End=0;End<2;++End)
    {
        Ring Prior;
        for (int I=0;I<=40;++I)
        {
            Ring Side;
            const float A=I*UE_PI/40;
            const float X=-14120-1540*End;
            const float F=FMath::Sin(A*14+End*7)+.61f*FMath::Cos(A*23-End*38)+.44f*FMath::Sin(End*141.f);
            for (int Out=0;Out<2;++Out)
            {
                const float R=Out ? 889+59*F : 604+23*F;
                Side.Add(M.Point(V(X+FMath::Sin(A*7)*63+F*25,R*FMath::Cos(A),
                                  float(Terrain::Height(FVector(X,0,0)))-141+R*1.19f*FMath::Sin(A)),
                                  Mix(Dye(0x51545a),Dye(0x94816d),.54f+.18f*F),V(End ? -1 : 1,0,0)));
            }
            if (I>0)
            {
                M.Triangle(Prior[End],Side[End],Prior[1-End]);
                M.Triangle(Prior[1-End],Side[End],Side[1-End]);
            }
            Swap(Prior,Side);
        }
    }
    return M.Finish(Mat);
}

