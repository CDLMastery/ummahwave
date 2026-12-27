const publicFlags={"ae":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoBAMAAACbTmAyAAAAElBMVEUAAAAAhD3////IEC6r1r+qqqqRmeBQAAAALUlEQVQ4y2MwhgNBvIBhVOFIVOiCFyApVMILRhUOJ4WheAGSQgb8YFThiFEIAL/lq1Xv0RoWAAAAAElFTkSuQmCC","al":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA5CAMAAACWNFwNAAAANlBMVEUAAADRAABcAAB+AAAqAAA+AADGAAD/AAAVAAD3AAC2AADbAADoAACnAABxAACKAACUAABNAADe0w+UAAACCElEQVRYw+2XvZLcMAyDIYoUSP3r/V82xd4VmdtkYsflsvK4+AaQSREGHy58gB/gB/g/wBgkyboUMjpJ9iHQVUmSIy4DBwrZpYpWIJNkBqpKlU4WjMvABq9kLAMAT2RyALAVZHXv18+wOGTM3VN2uESYw3Pqa44DL9fPsO8+TQHM3hXekkN7nwDUZt/XFSZYTQkAJgvgDiQKALQCRbpueTlelRmvh2D+euXrhuXBVBIAaBsvzGgKAKkkjjuWdR68rTPvWTbZzX/ivG2xfWP0SsT2dwJ9R9xomwTgjHfAcQC06wpbifFeYY3SblwOKx9s/cnTjZPX9cuhA9LSO4WpCXBjlltnsjeNcyyx37CcZjZNbv7bObqbFrU8r/dhV88hJ7Ta/MZNqxomkaH9zgqIaTG8afsGNu1ew2bcWQHdzDUEVYp8A6VIhXR1s+sKw6CNtZATPhTQ4chkqWwKuzN67WVbgUIBhAXQl91U7gCxSfIAmVRAyQwckly4DowtdZ4hZ2UPbgDYDM/ryDi5yr4MTHlnO2uQwfX6JptBjnUs75zisuWNRVYr1VQcAFzUSrFKrj+v5b8A62sYgrV8rZJcCl/CSv2fbDPUMwBkt/pIWEq5zQnMmVZ6Jn0NOw1o9i8C/wnYV0xgxorH8mHD39bIncA5vyLdY8Bwj0eBHJXPAj+/FR/gB/ho/QK2V3XaJqcKRgAAAABJRU5ErkJggg==","au":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAXVBMVEXkACvv8fZ+jrMIKG4OLHFBWY9Va5sBIWn////rQGD4v8ntvMkqRYGAkLR2h64zTYdKYZX3+Pujr8keO3rX2+e7w9fwcIiPnb0CImrr5exgdKGWo8H6z9erts7yzddHEiheAAABrklEQVRIx+2VyZKEIBBEQVASGwH3trf//8w5uAu2xAzHqYMRlvCiCrJSInOAJlzMkYEQQpAtCZ7cJJG5CAwiicwBqrkfyPVtXBEMTKYNc5U7IF+/BgMFL3bIDXDFFdy39373AsUeuQCvcEKk6Qlwh3yMwMcljlVtWzEXmI5hq08nuxdQjsBheqvstMBt+An0btMEThBCPFlnp9KAVi4wNNye66SoRUwgE4JFBZ7oMDrw15eyFST3yaYEXp3shhE4vX3OZbO6R//uC0fYFMglkbdV2HPmKGx34CrgcRi9BbcbPR+ScZvy/eXaFuVbbc1hgzuYgwfZDkN7qNDoTYYU5bRJ++xLz0g9H1gFHCe4FpuaybY6n8HOVc4DZ8syVd9ks8d5fwEUyOVSjrX1d4P9WxgTF6goVXErfD4jtxx0hkpFBhZJRGCaMdE0gmVpJCBr6BuoaMNitZyO9meinSFvAKDhkYAsoWOFVF/3zNgl8K503wJA2+urppnKrGIBsjEoS4Qo8UlpH6LDDNZuzOZ8jBugMQFAnQmR6WsgM8NgQlqul8f3uNfG1PH98B8oxA8n5FdQBY0ijQAAAABJRU5ErkJggg==","ba":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAANlBMVEUAI5X////n6vU/Wa9TWmT6yAISMpz+ywAwQnmAksrT2e1JYrMdPKECJJWTodKUotKNnNB/kMovD5pFAAAA30lEQVRIx63Ryw7CMAxEUTuBQvru//8sBHVRKicZ27Hk7dVIh+hyO/NOtCz0eL6ge1P9xmkaiWIktNgIDsPvt5XQYmvh9+aUQkhpxopAkGJgDhHciAQpMSdUBgpqZJCgSgZaqJFBg7AMHERl8CAoAwdRGXwhKKMKIjK6ICCjDLZldEFARrmwLaMPNmQMwbqMJViVMQTrMpaFVRljsCxjDRZlzMGSjDVYlDEvLMl4gqKMKyjJ+IKCjCsoyfgWCjLu4F3GH7zJdAj+y/iDp8x6ynRYmGWOLHNkmT7Bi4wQ/ADJxx38Ocik1AAAAABJRU5ErkJggg==","br":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA4CAMAAABdaI+oAAAAw1BMVEUAlED/ywAwJoEHlj4SmDs3LHv7yAKnuBZYpypCoi5trCXtyATixQYgmjf9ygG8lSk2LYT0xwQyKIE+NIdNPW5MRJGKsh25uxHHvg4vnjPWwgpmX6JFN3OsiDNgTWJeV5y74syKbUjYrBh8da5VRGmdu7vX7OGopsql2rzJnyGMhre0tdDI59aZtRp6riKVkL2V0rBWUJj4/PpaUpq018h5fKppwI7Q3d7Mx8CNpa58iqulycCjkISAdpbVrS9uaKTPuH6BIXwtAAACKElEQVRYw+1XaXOiQBDNtGJAUUaORMUDRQHFRI3mzm72//+qpYZhist1RKitVPm+WGrXq+7pN697bm6uuCJCrVYunyTLUol09VsU4LZeFp/YQgQtsRS69j1iuG9fztfsohi6zQvp+j2UQq9/iVbuOiiDzl1hBUkDwtBYTse6IOjj6bJBfhgUU1D9IaQbDYFhOAopHwooSJRJfYoOCegKOQVZLCRlhBQBUhCU8J/zZN6kUlYgB5Sxxa+gdqSVmZBHKMxou3t8Mq89NihfYw65mLOARw4F9QdMcSM4ghELGfTPkHL3fbE4bA+fi/fNs4njhMMur8wlOXYl/ljW1vLWznb99PLkLD522M2mGChIOqkVii/b3BsYG3vT/nBf15538E1KOE0EHlNQZHsRxuDGyjRdxwvynJAv42RkrlHGbS/EMN0L03deLEKpp2OzRpm0PYKMCCeq4QeHGuQtZIIzRvkPwlWcdOdvnU+Dg/BUyapKP8FeW9av0yXnNgUwaFG5E8ZtvHpvHE3JyKYzBdhQPtWIV47dNy7ZpIW9NOygwlV4RzRGt9Iw/OYTdurqdeYxpugMg+K1/fycCRMzB+KGz0BStG1W8CZyRB5zSNhXmCL4lEkzQd1puw2wBLns67jBYgzfGGvMYFGvfeEI0FYwMYuMgLwhRZtiGMWGFBujaJYeo2G9svj/B335q0gFy1L561wFC2cFK3H5S3sFz4ryHz4VPM2u+NH4C4s2LLeHO8TWAAAAAElFTkSuQmCC","ca":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAQlBMVEX/AAD/R0f/Y2P/29v/6Oj/Cgr/VFT/////Gxv/cnL/h4f/lZX/7+//srL/oKD/XFz/zs7/ycn/NTX/eXn/+Pj/u7s/V1YHAAABDUlEQVRIx+WWy3LDIAxFL0/xsgHb+f9f7aLO0KR2xgEt0qlWwNWcAWkkBBwYXTRctT8JVIoZmDMvUAGKFZiBzAXUmkgBgPpeDwOT8ckCQE4eiePJrgmOJYa2CZYFGJoQWIBTE27DwBqIdBMSUai9QB8LkUX8kRVHFGGJSvQdQAmYBcBM4n4uaAawGEB2AG/33dyA8TGYb8bQnDuYrqTIcwf5CUDlXnk49f4Np1cxnHqeXE7v6EpfpejlWF50b+lt9ki120Ath99iGOs2z6nZ0zHQvvyj5If74VOq3Siwwgk/121dtzp74VAGgXr/52Lc/0DNNIqEwDzbrCsz0HtmoJTMQGuZgUL8uxn7MvAL2t0iyxNQ808AAAAASUVORK5CYII=","cn":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAANlBMVEXuHCX//wDwLyHyVBvuIiP5qw3xPx71dRX+5wP3jRL4mRD/9gHzXxnySxz7wQn6tgv7ygj80QdOKUmjAAAAwElEQVQYGe3BSXLDMAwEwBkQBFct+f9nbSVOpORIwYdUsRv/msKTmBS42lvEbYZTZKuKe2TFDytrwl2JgpME3LUy4TcxKIYpueKPHAsGaDgUsoXDghepjQtG9MbTh+FFLcaqGCE7v1VcFMUYReGnHHClGLfxkOBFGw8RXjqZK9kUV0EwKnJTWGbHSUKsQTBEc8KTxoiLQhaMMcOXjgvL2eBpEQlws8CTpFThKnLvcCSZ2wJHoj3BmWCapmmapumtHrOgA8RDdxj4AAAAAElFTkSuQmCC","de":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAwAgMAAAD7ixVkAAAACVBMVEUAAADdAAD/zgDGIigcAAAAG0lEQVQoz2NgGAVUBaFYwKgg+YKrsIBRQbIFAbpUPtBQ8ZOVAAAAAElFTkSuQmCC","dz":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAAUVBMVEUAZjNJSDOfJDPGFDP+9PbgV3EvUjL////SEDTrkqJiPTOuHjPwrrrXKUl2NTP2ztX41tzzv8kYWzKMKzPUGTv86ezmd4zupLLohZftnq3aPVrdjsInAAAA+UlEQVRYw+2W2w6DIAyGQUHl6Pm093/QqTDGki0xthdLpHe9+VLo378l5GSUJ4MkYAIm4H2ABbU9n0SDA+ykqnyYhcGBNK+iMBoKzDwpW/RYsmY1Agb0PFWEpqwCArQHLpdxl1lzHVi4+iiabFx7ZazDGgJ0BapY2EJAgPb9YELaXYJ1BQI6BfqkHbgeDQjYOQG+Znk6UgjQfWEfzOGxp1ud7CqQHkAbgLUfmmH+lwq//uEM7nKO12V8HaJPijcvvFn+5Tbsuh9K54f0ww81xLF7vwC6AKw5Q9kpapqbzaw15yNw60nkrYe/l8PlwLEuh3TOJWAC3hL4BGQ8QncErwHBAAAAAElFTkSuQmCC","eg":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAMFBMVEX////OESYAAADaTFxAQEDUtE3z6cz9+/Xv4bj279r79+zhyoPPqzjavmfp16PBlAL2ZYIMAAAArklEQVRIx2MQJBIwjCocVTiYFBoTCRiwgOwHDMSBsnKilLEzlGUxFBChMH3VtMxVZUQYGF0+LbN8K2Ej2UPv7cp+G0qMwujv+VuJVXiVKIUx13OPEqPwaGxXxtUYYhTGZbQ9JUIh19Fr2dtyYxYQVMh5dmZq2Mw7EwgqZIvsyDnWMZWwQq4VLzo6+roIW80w83Vfx76ZRCQKzrSMtjQsNrsQCRiUiASjCkcVDiaFAG630XiA705LAAAAAElFTkSuQmCC","es":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAA3lBMVEX6vQCtFRnnkwabMRKZPA30tQH4uwGXKhDuswC+OxmrqKnjqQOuAyOcSQZ6bh+2TQ6bXAjFlwrvrQTSpyHnnQWzpXigIBCqoY5EZHlqbkeKVBK6ZCKHLxKoggWrWl/Sr0qUFBe8jKamiSDTnhKfUzLjsh/OWwo8MHOrcA6sKxiRdAmyXUfSZauEf1KvjHjccwvLhg+1rZixCiCjFB9BWGODIA7Zggeynaf5vwtvf2zJfwarbly2GxyyiwSuREt5G02qMkCjgCmvl4dxRwB7XgClO0cQP5Wpdl68fpO9fp8nzyHlAAABfklEQVRYw+3Wx26DQBAG4MVb6RhMM8Vg494r7o5byvu/UC5RTrktUpSI/7aXTzPSzGqAUHBACZZgCf4PsFJwwF9OtVBtyyxNbm+L4nDLauFIlq2WXFC300BfXBUxmFZJIWBPWTiC03ccRS+maxktIUWUOmjPj5m6iIFsDAbGQDNmANT2JifY6+HKxkAhzXpXyyKzqMUHsijCupKslaEkTdwbO0W8A2nbRFfu92T4no5SlzXsNp9H5jbRk8djPcxHo9xlDYkT3JxfxL6iackwl0apKwh9EXMtyTF+24jrgZZ0L+lH6naCuN/hqlC8HTr6Mgy7q1Us5W5NlPgqBDhWpnVKw+7q1TFUVFs8+caGiOcJqUMIl90LRQiyRnyscYmduU3qEEIEVUNTEWtIAeYemy9QrSNkco+N3Gwyg0KIMlWAKsKnJuemjH2/aYYUoskTITizfM3nA33PGwM5yMa73SGrgKrnedyfLAEAYGYy/P36zRR+OZTnXAmWYAn+lE9C+ywNWkwjFAAAAABJRU5ErkJggg==","fr":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAD1BMVEX///8AJlTOESbeYG5Wb42QNrxKAAAAJ0lEQVRIx2MQRAYODEiAWQkZMIwqHFU4qnBU4ajCUYWjCkcVUkEhAIQklyN0REMMAAAAAElFTkSuQmCC","gb":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAM1BMVEX///+6w9fzytGrtc3WTWM3UInxxMvIEC4BIWnAyNqqtc22wNT0ztTs7vT109n88fPO1OI8OV3ZAAABE0lEQVRIx+3XtxaDMAwF0AfBlFD//2tDDbasYnIYMvAGBpd7WJAEihJbWlezeQHVHuDNn3EZumI5MWvrQyNt0Oe2wyppgSEHlIVB6qBrkYdCRhcoqYEcV7smWnRpoItepnE1lg2VlECWq1dQJ3lQ4A5QIzlQ5E5QJmNQ4XxQIimociHIkyFocBTkyN4He4ObwYZm6jEO5Zxh3C95IMKdfoquIyUeeE8ugdXNecAH/AX8/y+FKw5b9hLBgN/iwRWHuHzB79c5LV9kNy5fKtdxBVYnYXBsC9BIGJzQpGQSBie2UYmEwSmNnidhcOoowpEwOGNYiklE3MVxjpCtxSUMnIQ0uKSR2CctLnFoP0mLS/6tOMgPj+pDAxFVOjwAAAAASUVORK5CYII=","gr":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAIVBMVEX///8NXq9Kh8PD1+uGr9fL3e4xdrtnms2lw+GXut11pNKU2lP+AAAAaklEQVRIx2MQBAExBgZWQfyAYRgrFGfACYaCQiUQUAcqBDO0jHEBNG0cuINnKCgEe8kUqAbMsFTCBeDhyDwc4hpVoZgLLjC8sivYS55AhS74AcOwAkpEAgZBIsGQUGhMJBhecT2sopBYhQBrinTBHs9DVgAAAABJRU5ErkJggg==","hu":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoBAMAAACbTmAyAAAAD1BMVEVHcFDOKTn////zyc3R29PS+FOWAAAAI0lEQVQ4y2MUZCAOMDGMKhwpClmUiFX4fjQcRxPFKBgFhAAALW4BgB9qup8AAAAASUVORK5CYII=","id":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1AgMAAACrRoTXAAAACVBMVEX/AAD/////f3/sDLJDAAAAG0lEQVQ4y2NgGAWjAC9YhQUwhGIBo4KjgnAAAA8AufGM9Lq4AAAAAElFTkSuQmCC","in":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAAP1BMVEX///8Eajj/aCBDj2r/jljo6PUOCpDa2u60s92IhslfXLbQz+rEw+RubL2mpdf39/w7OaZ/fcQkIZpST7CVk8+BV7XQAAAA3klEQVRYw+3UyW0EMQxE0bbHxZ3a84/Vh05gAOmoH8ADoYXP7+GeC17wghe84Av+He75JpQ+Zy94DhWDmlmjEWc8pc5ABXfSE15pUhGMAKSVfQ+kzEUkQhxK++fYJ1iKZq4Sjtm3wRYVmlN1pqLG3PUqMcvKJMpcwkz7TwYuSyeR6RLH8O0JnWVljpG5hJ3q7ohDKnSaqpmiyti+FGtwKWqmJZybbYNOnb2ESIijkx/4KcMrgjkAp3Li7xl1BgDuZGe2A7d32zQ+tb8eXmbrS+5zuOfncBe84AUveMG3f5ZgHCG26UDJAAAAAElFTkSuQmCC","iq":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAAOVBMVEUAAAC/3s5ss49BnW7ZTFsBAQECez3////NESVAQEApkFzw+PS02MYZiFCDv6Hg7+jQ59uby7PJ49bXZjfsAAAAwUlEQVRYw+3UwRKDIAxFUUgqtAlJ0P//2KI4jluVVZu7wGFz5rExvAcXHHTQQQcd7OBrcCEP7jdAPo5W5dPlHmhU26nab8u8lIrlAWgC6wegr43MVOkBaNKn7WCbOj8CTeb1ncuxsMADkK17JaWygwp4E7QmYWnUGqJuIJPA3YXcFCHcEwXBnOckIpQqkV5/MqZzCilxA7cqJby+UDSWeGQWI2frF15ivAwqZKt/+3O4Bn4GF6YwtMlBBx100MEOfgHqnVW/ET3jKgAAAABJRU5ErkJggg==","ir":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAuCAMAAACI524uAAAASFBMVEXaAAAjn0D////pZ2ff8eT73t7rdHSDyZRIsGF4xIrdExPgJSVtv4A0pk/nV1fthobO6tWNzZzzqan4ysrkRkb509P+8/OX0qWLEptIAAABNklEQVRIx+2UgYrDIAyG3TL1om0yrXbv/6YXnbeucHdsEDg4mlI+bfw/pNSak3KZQ3gID+HfCD9azfMe83vYgiJExMl77EiIfhpAn/wkQD+QtplvCbkEfp+fzTyhrJRsg+9Ikp0SJryJXHINfgAFKC28iSHJar/Pn8z1crm0e+D6O35ufPXNWbleFNacq6LQ1tXxWq2WMMd8LqVDRbiEzE3I2VQVIRCvTWiZQEVYMt2FlIuKkBju7xCYVITMsjMi2SmzinCFNWaiHGWg9R3aWEpcrd5JqTmEF4/Kq2d5WXTP8hs/h2ytXayttcMOLA/U9/rZGHAOgGiABK4BnlAEQCBw0GdtaXG74EAwQSLg2D0AA84xd7jvMRK8zwdjQoghxviM8AWzIfSHvXEfPmPLm6OOOup/1CdX/yf+Rq7ZNAAAAABJRU5ErkJggg==","kr":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAA3lBMVEX///8AR6DNLjoAAADt7e0UFBQODg7p6em3t7fz8vP5+PhXV1egoKBOTk6np6caGhqamppCQkKRkZG8vLzj4+M7OzsJCQm0MEYRRJfAMUNcXFxkZGTHx8evr69xcXGzs7O6y+TRPUjonqRyOWgRU6bV1dVJSUk1NTVtlsnihY2lvt79/P0cRJL0zdDvub4sLCxfX19Gerrca3SQrtZfO3DV4O/XWGGCpNA3QITUcX1cicL21tlUhL/ki5KlMk6/v7+9r8UhX6xxb5+TNVf55edCPn8nTpi2cYnVo7HMzMwEGb/sAAACqUlEQVRYw+2XaXOiQBCGgR5uDUQELxCjxgtjvHJnk72P//+HdoaIjgrMSKVqa6vSVX4Q22d46aH7HUH4iP8imhW+vIrJl3cG4PDkaQBnPHmqDGXDZSId1yiDrHIAcRpqg4dQXhJSPWgjvDSbVwIIfICKppSyk2xFqwD4WHSJxasqYOoWuLoM59lZ51jFECyjeX3JApLUFnjVJijV/GWrAC2dWWkbQHOIYIYY8mCw6FeHUemqB3MiGD/uAXX5qjteLsfdmbFXOsEFSzdBUXMFWzoRXKbS9PGFtImL7hapDn2El28ha2/pY8EOFmufUUK6W1yMnO1UK1qSnwm8vG6R6qq7/aUvpYMYR5ufBmAhomg+zKu0PsfVpQTfSkfxQFfaI5XOf0HlEhYcbL59klKiu3vnA1vWWBsRGTIke+tJSo0rqtKI42X23STrVzrwNqm065/UFqNOQ8q/xVPjawZPGhcE/jwEfev1XuLdWIx3I9ZoWmNdF3H8IBe/FwJ2xDXFq03Ft6jXij7EiSi+HPMwsSHNigLriehaXdxFryDwhtxNj2ydRo/miVPpqVhV+vHf79f34kE0omLARzEjHgruw0kW8PdpHH+4eZejL+m86aZvo+EfDhzdbTrpwM+ndJsg7ofJABil8e6oyVdi9UMdz2OV8izPx7znpHnhjo0/zbyOjWcKHqAmNUSjo3t8jChLYIKsz3PcA5liWHAYUFNv0qdx/RU19cIQ54V5Uy+ey3jlvfFtrLbI/kin5zK2BOX8uUwm2byqtNV9o2Z0VqPFYnHX2Td9gtpWVIZzIJULUSDbAYe3sa0QOUwXSwRzui+Px32R1CafPyRWicMfEjFvhi7fwYbEzIUcDvZEjz3gOQUQU+wyHUZ8ClB4TgHvfk4RBPOdT1If8a/jL1S9MUKKtUGPAAAAAElFTkSuQmCC","kw":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoBAMAAACbTmAyAAAAJFBMVEUAAAAAej3OESb///+r07/vr7YAIxE7BAoAbTa5DiGBChcATCXRWgzTAAAAgElEQVQ4y+3OMQ2AMBQG4TdBUiYs/BawgAU8YKEjFpBQBzgkKZQy9d1MuPkbztaRZXZQ2G0Q2kChrRSizQzJZoZk84Jg84b+ZoHuZoHu5gO9zQptbvaCU7MffgkuzaqLava4IAb7HcIkBqMYDGLQHSwwicEoBoMYJIMZJjEYmdMJzhK90NmrvocAAAAASUVORK5CYII=","ly":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAM1BMVEUAAACUlJShoaHU1NQKCgq1tbVHR0fnABMjnkb+/v4oKCjAwMCEhITo6OgVFRVcXFzu7u75/VnvAAAAaklEQVRIx+3TSw7AIAgEUESgRe3n/qetie0NZlENs3L1MgagDRwKMMAlwcissXxUNpzXPAmRGJ2gfs7jUbSzAFD9bSbOmgDgUQd3qXuWP4J6fwroy+YJOxT42vRqnLWVOPBps4MTYIBLgg8OLjDM5nxhtwAAAABJRU5ErkJggg==","ma":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAIVBMVEXBJy0FYDIxUjG2KSxgRC8ZWjF1PS5FTDCMNi2jLy1WRy8rLUoOAAAAyklEQVQYGe3BsW6CUBSA4V9pUDYiciVOeNvGdAPdnLRx6IqJ0ZH7BrZJwypJu5O+QdMXLfEBOGdy4vvo9TS8DB2/RGeYopNH6DiDzvIDFS+pMzT8cFCiMbyMUgTBvrV7ep3uWw0dXGxtYW1sbWHoEixKKqjwJw2dHibrBNx6sUXwfYog/zwj8d5TWM0yRHncBEWIrP4x7iVBVvE7Z4nMjI/Hq0M0jnaPq2l+RTI6GHDPFySDuIGgCJHUf7Q2CZI3br6QZNx49Hr39w+fRBxMPesapgAAAABJRU5ErkJggg==","my":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAPFBMVEUAAGYzAE0XElzywQXYPz/yv7//zADMAAD////lf39NPUbBmhh1XTbTqBE5LU8qIlWTdiphTj5/ZTOqiCG9Hr0CAAABDUlEQVRIx9WVzW7EIAyEXXt3tmtM+Mn7v2tPASJFFSFslc6Ji0c232CIOvXqFH3ccOFjw0en9lW6CvxqR57fndrZCXxiIppkGIG4nQOFQKE1fHaqVqTGjzKpUr4EhQV+OyppNotKyuOGBmgh7RZxTha31A7fnSoFK2RrkEkhgECJeRhKnZiS9wIA4l0apsyAq/NlAABaKqdHrh0Gc6XDmvHTUFy5Q6J6hxdiE4H0G+XTwQ6AcMlhMrOc2hyef3rWYjFSJbv+lv3WEVMI+x0xsr4MwKp8vG2GFmzIDhAf+S++gJEFO8fwq1PdOXxN1nzDx2R1X3Y3lOmG78n6B5Snj3x/ytODfX/Kz8m6P+UfevBF/xzUcWoAAAAASUVORK5CYII=","ng":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoAgMAAAAUDpWSAAAACVBMVEUAh1H///9Vr4uWGPtkAAAAG0lEQVQoz2NgAAPOUDBIYEAGo4KjgqOCxAkCAIRHYBnmvcLcAAAAAElFTkSuQmCC","om":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAuBAMAAABNF4MvAAAAMFBMVEXfGiMAfjz////nVFqnMynqZmyUOyvtf4TzqKveIyvkPEThLDXwj5TrcHb3wsT84+QXNuhyAAAAkElEQVQ4y2NgQAZBSjgBWH4nEHNvIELhYoblE6YSYyLvAmaGW8Qo5Dw9fXIBMQoZImzsFhClcEdFKVG+XlF6LuI7UQqrzoceJsrqe/8DiLKaYV3zY6IUcvcwzCAqeOYUMHCXE6GQtQtEdBNWOHcCiFxLjGdgYLMxTsAwCkYBlcAUF5wAVWGiIE4wqnBUIfkKAYl3gSkztzPhAAAAAElFTkSuQmCC","ph":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAk1BMVEX////+6Ib94Wn95Hb+8rr//vT+76vOESYAOKj80RX93VD/++b+65j/9Mb94GD+7aP81Cb/99X91zT7/P5pis3BzurVNUb76uz43ODk6vYQRa7RGy8hUrT08/gHParTJjnpkpyKpNfhaXfaSFnT3PBBar7keobdV2ZUesbspa3ywMWftN720dUyX7n++PnvsrisvuJ0e8aBAAABXElEQVRIx62W6XLCMAyE5Stq7pPQQoCe9KKl7/90DUkMpg3DxNb+9Ey+sVcrRTBrbkgFUD4saIEAdxUtMAT1/EIJDBIJ8NOQAVPfb4GtlWuqG3oshs7KNzIPtWZfNFU29LkgBsKqWtMCna08Y0kCK01eng31KR2sNIFREblbOQAYZ23EkxQUC9LuxLYb9Wu58EAK2UJFrlPZOADDSPAk8wuesEgNZ6XVYDtVOPMPKuKzCFWWwDRWnt8rVtLrDxXIcLqV3aceEzwYgAEXrM+jCrLD8ycOtuvA/Qan6NqTd0+IFkCjKLlZlPkjoh3QiE2qYwPf90u0Beac/wv2R41oDexbLzBa7/YV0QH4dzjMt4juwOP4gvcNUgAhdjFvDOhk3gXgartESqCDeSfg6Uc/uc/GgXoVseizUWDUL0tWfTZ+w26d29eIVMB24aQwz6gyjXlHYElkngbuaiTVLzAfWkblawOMAAAAAElFTkSuQmCC","pk":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAARVBMVEUAQRwFRCB8nYolXD0bVTNchW7a493////5+vlojnjq7+zK2NA2aUuGpZMTTyxHdlu6zMGdtqfz9vSswbUOSyiovrGOqpqBxLXDAAABO0lEQVRYw+2WSZKDMAxFbTw8D8wE7n/UXkC6GuJUiPGu0VJ2PSRZSF+QMHHFbuANvIHiURSovS4ZoRrio2DK0mDbkjWscGpXTHkNOEC1c7T9JaABewjJDUKaKhNYOzCHmlpicDoPKC1weJE6cKzCeaAB7P7JIwB1JjAC0z4+P1sg5KWsAJrXPopLTLXmZ2BFqlweJYTMAs5JYLdk92GfTFk9coHSAszl5qF0AKHggA0AqHLAtYmbcsAegLEtBmxW51QMWG9enwbI7/9lu3pdfWoPngD6zT0miNrkzkPgZcoKYXqZNbHH50m/G1hqSpTh7E552tT9fmZIhHx26zV/Tl0cqmboxzfdfnIve/d6zfkrUqQbj7dCd03b6GUXpFvaAuprDltw03sh9qXg1J33nS6qYOUt2m/gPwT+AAB0KIxuwuzlAAAAAElFTkSuQmCC","ru":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAD1BMVEXVKx4AOab///+OMEuqveHhfiP9AAAAKUlEQVRIx2NUYiAOMDGMKhxVOHgUshCbcBkFR8NxVOFwTuGjYBQMSQAASsMAwmh8IyAAAAAASUVORK5CYII=","sa":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAAVFBMVEUAVDAeaEh2o4+KsJ8OXTs5el4IWTZ+qZZAf2QWYkFLhmxXjncnbk9tnYgvc1ZFgmhglH5QinG/1Muxy7+jwbSYuqyRtaYDVjOErZvg6ubT4dv7/PwhsBJvAAABnUlEQVQYGe3BSW7dMBAFwMex2ZxHifq+/z2DLLIzEDrIUlV4vV6vczYi3iJqNgxjNWe+G8qwQmYho42arZBR45hpNdaZ9vZ0e5+qS25Ib8RkR5raDJOHKBdOacMDhlJZJhhQiYJwmX5DxUgIRu+NjShxysBXWCmbEqloFa0ZKK4qUGaVnctxgqwmnDIsyRf5WesmpfLYe/URqycSuKqpxfZK2144dXdfR4LrAuSCCE3cRlujzafkS2gp7RW6dRdO2V4lxMzbJDJZKjPYm7ieKNetLAhQmIEvHMuSea/nqeqh7l1VJufdyddwpczUorr3ihdO5eRl025L1gsRmDm1ZW7bgi8UPCFKljw3TomkC2xy1SOB7nZh9t4/X0+rOlkeVgdb2Uuccm3QnGFlxQ2lTy1Ji74cEEoDbXJVBwuPUzxkyeoSkLr1yaa3PC7GnRA+tmhXqFQjlsAx1wcxAgsf9HhGDFasT2s5+bKSkRoiyKTxUw5/WAAi4rcItni9Xn9jA/5Npe+pDxF5/By77z001dcX/h8PAWHwer1eP/ILL3kYDinfdx8AAAAASUVORK5CYII=","sd":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAPFBMVEXSEDQAUh0Ebiihxq6/v7/0w8w8VSsAAAD///8AcikqiEsNeDPV6NytITIAEwYAKA6DNC/3+vhdpXfJtK+w9OFnAAAAqklEQVRIx73UUQ6CMBBFUaZoxwcqqPvfqwaN2BJ+Oje+BZzkZgpd7uApX2BQaYZBpQyDQrMXkMzWZ5kGsWytm2mQubZ+R2QXIHFtVcs0mIbHMbINqDT2p8C24Gv3GwxqOMOg2rN3wPbsXbA1+38gnEwfhX428MOmP72xP0RWg8k8tvoHOzkK2tVR0NxJMJ5bgkBuAZo7CTK5KwjlfkFzJ0Eu9w2CuQtozu4JAZNEJ3ifkIYAAAAASUVORK5CYII=","so":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAIVBMVEVBj97///+gx+9sqObu9f2u0PFZneLc6/qKuutPl+DK4PYgwzZnAAAAoklEQVQYGe3BsQ7BUBQG4D+uqvWvFqPeGIzXaFODuX0DTSQSUy1mvILNG/Qt3TRi7DmDwXC/D0HwU8ZBJyqhM9xCZz2BTpVBp0ihYkgHjYgsIXlYa5fkzlq7Qp8zv1r0yvmRoJ8p2EkdBC92Woju9OaQxfQayGp6U8hyeglkF2YVZxCNmN7GBQ+QDHgFTlxAEifw8gaSo4Nn9pBs0HkiCP7YG9+TElg+FrJjAAAAAElFTkSuQmCC","sy":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAALVBMVEX///8Aej0AAADOESZAm21AQEDXPU7ojZf64+b31tr98/TqmaLeYW/tp6/ke4eNSid0AAAAi0lEQVRIx2MQJBIwjCocVTiYFLoQCRhoCDgn4GMhAfYCfCwkwJaAj4UEJlvgYyGBYnN8LBjgNQaDC9hZyKANJJaBi4UMHhsb2+FmIXva2DgBNwsJNBsbW+BmIYHN5sXWuFlIIG0CZxpuFgJwnGJgWLMAFwsJcIGIBbhYJIFQIgGDEpFgVOGowsGkEADVYM8oztYKiwAAAABJRU5ErkJggg==","tr":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAASFBMVEXjChfoLDf3trrlFCH1oabpN0L+8fH////mHyvsUVr85ebrSlTwcXjxho32q6/72tztXGXzlZv4wcTykJX++PnqRE7weoH6z9HJeFUyAAAA7ElEQVRYw+2W2RKDIAxFAZFFFhG3///TjmBb21JHIY/cF2dk5pjchESEqqqqqq5LuIUSaxQQThK+ayJtOa6x/CiCC3m4jyBmFyUQVrQrS1x0kUfFK+JRlvBifP2Hda3IB0b/ui9Ck81rY76p0uIsKg28IdlLNAfIAjBpmeRue9wruQw8/+eMYUmZvgU0AWhOPkZyLNRJB1mq/Neaxv28V3u3c32zJgN0hMuJh3OOhzN0lcH7EP6mgN9lNAJPG9SsgbiCzcPnhJ3evVM2sQ87xRsZd4orXXsGduttaQ8T5F4OSG29h/tzqKqqqnoAliYK+q/+x14AAAAASUVORK5CYII=","us":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAqCAMAAAATdiw4AAAAS1BMVEWzGUL///8KMWHsxtDZjKHGU3IMNGMgQ28nSXQ1VX1xXYBgeZiJnLP//v7CzNhGZIgRN2bl6e9RbY+xvc1wh6Prxc+Zqr709vhyX4F3rzwPAAABHklEQVRIx+2UwW7CMBQEzQD77MYkjgmh//+lvUAhFkplK4dWdA5W5rJStKvn+AFXCzYFUNcJwmSUXh+ofgBiBIZelF4fiBKBlAgkyWzp7Ou4OIBu9ODHDnQ+69lhV8fJgWGelOQNw/ulNwRaP4BiFAy9UfqhEgcxILoOEaJQ4Q2lQJgNbA6gadKz0xb4ai4351iJgw7AB7h9Lr2hlOtjLlej9IbZrA+7IRDyaGBjBs2znr2pFMMPKGkwjBCW3hDo+3wfcu49pTdcm2LYhTcdhxANLD6G/e20lbI27IbATJJ8kBKZlMgkcfeG4/DyDj68oRTvgdsjSq8O/PxYp/qXT7tNOW0feNlvysW9Ib+/5c0DjxvzB1o+bMz/cXgHvgD4OyGtUE286gAAAABJRU5ErkJggg==","ye":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1BAMAAAAkBnF3AAAAD1BMVEXOESYAAAD///9AQEDaTFxBpdq5AAAAK0lEQVRIx2NgGAWjYCgCFyIBgxKRYFThqMJBpdCYSMAgSCQYVTiqcDApBACrHpoRBVZ+DQAAAABJRU5ErkJggg==","za":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAAh1BMVEUAd0ngPDEAFIn///8AAAD/uBw/mHZAT6fobWUffkP1th0mGwP3+/luspfr7/Ufh1/U6OCLwaxylDTIqiVkkDe8pycCd0hcabQwkWv98vHjTUPC39NvUAvsgnt7WA3GjxUWKJT2sRqyuNwKfFD2x8TQlha2vN32xMHMkxYYKpVBmXc/LgftiYK6uY87AAABU0lEQVRYw63XiVaDMBCF4REnKFBrW0HrVmsX9/d/PhMiCtlMMnMf4D/fCYUCwLD98lTt9e6ENBitnKvi7SNbkAUJ05ULKtII0pFgbU1DwspOauQhDwniqmJFghD16tpGznKRMihYkXBURRfyYpZ1uQE3ghUJiM0/yLSTlEEMIO+TkX0Qmzc2pA4GkJeJyCHIhvwNSuRzGPl1HrNREJunMDJq4yDiQ/gk04MMSCMokd6TLGP2YQUDyLihPS8yN0hDonMEpDuIn/0PqK54hV3Fe4Yt71XuuK4yiecIenl5d4qfl3cv66dNx/W0ofOmwU2YN785i5n5n+Ll7d6LqEEsryhSgj8vD17ey7ZICrLxdJCR1wf9vEUyTwWPPBf3L+jhrbN4Oli3vnfstNMbgpw8FWx93yk5PBVk5bmCmrfbFjzBksYzg3sqzwjqL3oKbxLk4Ml9A6WBNBfZU3I6AAAAAElFTkSuQmCC"};
// Unconfirmed embeds are private loopback previews only.
const preview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
if (preview)
  for (const station of stations)
    if (station.localUrl) station.url = station.localUrl;
const $ = (s) => document.querySelector(s),
  audio = $("audio"),
  modal = $("dialog"),
  store = (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  read = (k, d) => JSON.parse(localStorage.getItem(k) ?? "null") ?? d;
let lang = read(
  "lang",
  ["ar", "fr"].includes(navigator.language.slice(0, 2))
    ? navigator.language.slice(0, 2)
    : "en",
);
const t = (a, b, c) => [a, b, c][["en", "fr", "ar"].indexOf(lang)],
  ico = (n) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[n] +
    "</svg>";
const btn = (icon, label, action, cls = "", txt = "") =>
  '<button class="' +
  cls +
  '" title="' +
  label +
  '" aria-label="' +
  label +
  '" onclick="' +
  action +
  '">' +
  (icon ? ico(icon) : "") +
  txt +
  "</button>";
const country = (c) =>
    c
      ? new Intl.DisplayNames(lang, { type: "region" }).of(c.toUpperCase())
      : t("Global", "Monde", "عالمي"),
  language = (l) =>
    l === "ber"
      ? t("Tamazight", "Tamazight", "الأمازيغية")
      : new Intl.DisplayNames(lang, { type: "language" }).of(l);
const flag = (c) =>
  c ? '<img class="flag" src="' + publicFlags[c] + '" alt="">' : ico("globe");
const find = (id) => stations.find((s) => s.id == id),
  cover = (s) =>
    '<img class="cover" alt="" src="cover' +
    (stations.indexOf(s) % 8) +
    '.png">';
let fav = read("fav", []),
  recent = read("recent", []).filter(find),
  current =
    stations.find((s) => s.id === read("last", 0) && s.url) || stations[0],
  page = 0,
  filter = {},
  sort = 0,
  query = "",
  until = 0,
  failed = false,
  busy = false,
  notice,
  install,
  health = {},
  counts = read("plays", {});
const pages = () => [
  t("Explore", "Explorer", "استكشف"),
  t("Favorites", "Favoris", "المفضلة"),
  t("Recently played", "Écoutes récentes", "استمعت مؤخراً"),
];
const titles = () => [
  t("Featured stations", "À la une", "محطات مميزة"),
  t("Popular stations", "Populaires", "الأكثر استماعاً"),
  t("Recently added", "Ajouts récents", "أضيفت مؤخراً"),
  t("All stations", "Toutes les radios", "كل المحطات"),
];
const filters = () => ({
  c: t("Countries", "Pays", "الدول"),
  l: t("Languages", "Langues", "اللغات"),
  k: t("Categories", "Catégories", "الفئات"),
});
const category = (k) =>
  ({
    Kids: t("Kids", "Enfants", "الأطفال"),
    "Holy Mosques": t("Holy Mosques", "Lieux saints", "الحرمين الشريفين"),
    Quran: t("Quran", "Coran", "القرآن"),
    Translation: t("Translation", "Traduction", "ترجمة"),
    Lectures: t("Lectures", "Conférences", "محاضرات"),
    News: t("News", "Actualités", "أخبار"),
    Community: t("Community", "Communauté", "مجتمع"),
    Stories: t("Stories", "Récits", "قصص"),
    Dhikr: t("Dhikr", "Dhikr", "أذكار"),
    Hadith: t("Hadith", "Hadith", "حديث"),
    Ramadan: t("Ramadan", "Ramadan", "رمضان"),
    Tafsir: t("Tafsir", "Tafsir", "تفسير"),
  })[k] || k;
const label = (k, v) => ({ c: country, l: language, k: category })[k](v);
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("light", read("light", false));
  $("header").innerHTML =
    '<button onclick="home(0)" class="brand" dir="ltr"><img src="logo.svg" alt=""><span>Ummah<span class="accent">Wave</span></span></button><nav>' +
    [0, 7, 3, 4, 5, 1, 6]
      .map((i) => {
        const p =
          i === 7
            ? xName()
            : i === 6
              ? libName()
              : i === 5
                ? dailyName()
                : i === 4
                  ? t("Prayer", "Prière", "الصلاة")
                  : i === 3
                    ? t("Quran", "Coran", "القرآن")
                    : pages()[i];
        return btn(
          [
            "compass",
            "heart",
            "history",
            "book-open",
            "moon-star",
            "flower-2",
            "library-big",
            "headphones",
          ][i],
          p,
          i === 7
            ? "openDiscover()"
            : i === 6
              ? "openLib()"
              : i === 5
                ? "openDaily()"
                : i === 4
                  ? "openPrayer()"
                  : i === 3
                    ? "openQ()"
                    : "home(" + i + ")",
          (
            X.open
              ? i === 7
              : L.open
                ? i === 6
                : D.open
                  ? i === 5
                  : P.open
                    ? i === 4
                    : Q.open
                      ? i === 3
                      : page === i || (page === 2 && i === 6)
          )
            ? "selected"
            : "",
          p,
        );
      })
      .join("") +
    '</nav><div class="menu"><label class="flex lang">' +
    ico("globe") +
    lang.toUpperCase() +
    ico("chevron-down") +
    '<select aria-label="Language" onchange="changeLocale(this.value)">' +
    ["English", "Français", "العربية"]
      .map(
        (x, i) =>
          '<option value="' +
          ["en", "fr", "ar"][i] +
          '" ' +
          (lang === ["en", "fr", "ar"][i] ? "selected" : "") +
          ">" +
          x +
          "</option>",
      )
      .join("") +
    '</select></label><i class="divider"></i>' +
    btn(
      read("light", false) ? "moon" : "sun",
      t("Theme", "Thème", "المظهر"),
      "store('light',!read('light',false));render()",
    ) +
    btn("menu", "Menu", "menu()") +
    "</div>";
  if (X.open) {
    renderDiscover();
    player();
    return;
  }
  if (L.open) {
    renderLib();
    player();
    return;
  }
  if (D.open) {
    renderDaily();
    player();
    return;
  }
  if (P.open) {
    renderPrayer();
    player();
    return;
  }
  if (Q.open) {
    renderQ();
    player();
    return;
  }
  let list = document.body.classList.contains("listing"),
    wide = document.body.classList.contains("wide");
  $("#filters").innerHTML =
    '<div class="flex space"><h1>' +
    (page
      ? pages()[page]
      : t("Explore radio", "Explorer les radios", "استكشف الإذاعات")) +
    "</h1>" +
    btn(
      list ? "globe" : "sliders-horizontal",
      list ? "Globe" : filters().k,
      list ? "view(false)" : "pick('k')",
      filter.k ? "accent" : "",
    ) +
    '</div><div class="sub">' +
    (page === 1
      ? qFavSummary()
      : stations.length +
        t(" channels · ", " chaînes · ", " قناة · ") +
        Object.keys(regions).length +
        t(" regions", " régions", " منطقة")) +
    '</div><label class="search">' +
    ico("search") +
    '<input type="search" placeholder="' +
    t(
      page === 1 ? "Search favorites" : "Search stations, countries...",
      page === 1
        ? "Rechercher dans les favoris"
        : "Rechercher une radio, un pays…",
      page === 1 ? "ابحث في المفضلة" : "ابحث عن إذاعة أو دولة…",
    ) +
    '" oninput="query=this.value;rows();draw()"></label><div class="group">' +
    ["c", "l"]
      .map((k) =>
        btn(
          k === "c" ? "earth" : "languages",
          filters()[k],
          "pick('" + k + "')",
          "btn " + (filter[k] ? "active" : ""),
          (filter[k] ? label(k, filter[k]) : filters()[k]) +
            ico("chevron-down"),
        ),
      )
      .join("") +
    '</div><div class="flex space section"></div>';
  $(".search input").value = query;
  $("#maptools").innerHTML =
    '<div class="flex view">' +
    btn("globe", "Globe", "view(false)", "on", t("Globe", "Globe", "الكرة")) +
    btn("list", "List", "view(true)", "", t("List", "Liste", "قائمة")) +
    "</div>" +
    btn(wide ? "minimize" : "maximize", "Expand", "expandMap()", "expand") +
    '<div class="tools">' +
    btn("plus", "Zoom in", "zoom(1.2)") +
    btn("minus", "Zoom out", "zoom(.83)") +
    btn("locate-fixed", "Reset globe", "resetMap()") +
    '</div><div class="hint flex">' +
    ico("hand") +
    t(
      "Drag to rotate · Scroll to zoom",
      "Glisser pour tourner · Défiler pour zoomer",
      "اسحب للتدوير · مرر للتكبير",
    ) +
    "</div>";
  rows();
  player();
}
function view(list) {
  document.body.classList.toggle("listing", list);
  document.body.classList.remove("wide");
  render();
  $("main").scrollTop = 0;
}
function expandMap() {
  document.body.classList.toggle("wide");
  render();
}
function home(i) {
  if (X.open) closeDiscover(true);
  if (L.open) closeLib(true);
  if (D.open) closeDaily(true);
  if (P.open) closePrayer(true);
  if (Q.open) closeQ();
  page = i;
  filter = {};
  query = "";
  sort = 0;
  document.body.classList.remove("wide");
  render();
  draw();
  $("main").scrollTop = i ? $("#sky").offsetHeight : 0;
}
function subset(ignore) {
  let arr =
    page === 2
      ? recent.map(find)
      : stations.filter((s) =>
          page === 1 ? fav.includes(s.id) : !health[s.id]?.hidden,
        );
  return arr.filter(
    (s) =>
      Object.keys(filter).every((k) => k === ignore || s[k] === filter[k]) &&
      [s.n, s.alias || "", country(s.c), category(s.k), language(s.l)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
}
function ordered() {
  let arr = subset();
  if (!page && sort === 1)
    arr = arr
      .filter((s) => counts[s.id])
      .sort((a, b) => counts[b.id] - counts[a.id]);
  if (!page && sort === 2) arr.reverse();
  if (!page && sort === 3) arr.sort((a, b) => a.n.localeCompare(b.n));
  return arr;
}
function heart(s) {
  return btn(
    "heart",
    pages()[1],
    "love(" + s.id + ")",
    fav.includes(s.id) ? "liked" : "heart",
  );
}
function love(id) {
  fav = fav.includes(id) ? fav.filter((x) => x !== id) : [id, ...fav];
  store("fav", fav);
  rows();
  player();
  draw();
}
function link(s, foot = false) {
  let trans = s.k === "Translation" || s.l === "fil";
  return (
    '<a class="mainlink" href="#station/' +
    s.id +
    '">' +
    cover(s) +
    '<div class="copy"><strong>' +
    s.n +
    "</strong><small>" +
    (trans ? category(s.k) : flag(s.c) + " " + country(s.c)) +
    " · " +
    language(s.l) +
    (health[s.id]?.fail ? " · " + t("Unstable", "Instable", "متقطع") : "") +
    "</small></div></a>"
  );
}
function playing(s) {
  return !X.track && !Q.track && current === s && (!audio.paused || busy);
}
function action(s, cls = "circle solid") {
  return s.url
    ? btn(
        playing(s) ? "pause" : "play",
        playing(s) ? "Pause" : "Play " + s.n,
        "tune(" + s.id + ")",
        cls + (playing(s) ? " playing" : ""),
      )
    : '<a target="_blank" rel="noopener" class="circle" title="Official site" href="' +
        s.site +
        '">' +
        ico("arrow-up-right") +
        "</a>";
}
function rows() {
  if (X.open) return;
  if (L.open) return;
  if (!$(".section")) return;
  let a = ordered(),
    filtered = Object.keys(filter).length || query;
  $(".section").innerHTML =
    "<h2>" +
    (filtered
      ? (filter.k ? category(filter.k) : t("Stations", "Radios", "المحطات")) +
        " (" +
        a.length +
        ")"
      : page
        ? pages()[page]
        : titles()[sort]) +
    "</h2>" +
    (filtered
      ? btn(
          "x",
          "Reset",
          "home(" + page + ")",
          "",
          t("Clear", "Effacer", "مسح"),
        )
      : page
        ? ""
        : btn(
            "",
            titles()[3],
            "sortMenu()",
            "",
            t("Browse", "Parcourir", "تصفح") + ico("chevron-down"),
          ));
  $("#results").innerHTML =
    a
      .map(
        (s) => '<div class="row">' + link(s) + heart(s) + action(s) + "</div>",
      )
      .join("") ||
    '<div class="empty">' +
      (page === 1
        ? t(
            "Tap a heart to save a station.",
            "Touchez un cœur pour enregistrer.",
            "اضغط على القلب للحفظ",
          )
        : page === 2 || sort === 1
          ? t("No plays yet", "Aucune écoute", "لا توجد استماعات")
          : t(
              "No matching stations",
              "Aucune radio trouvée",
              "لا توجد نتائج",
            )) +
      "</div>";
  if (page === 1 && !Object.keys(filter).length) {
    $(".section").innerHTML =
      "<h2>" +
      qTabs()[1] +
      "</h2>" +
      btn(
        "plus",
        qTabs()[1],
        "qFromFavorites()",
        "accent",
        t("Add", "Ajouter", "إضافة"),
      );
    $("#filters .sub").textContent = qFavSummary();
    $("#results").insertAdjacentHTML("afterbegin", qFavorites());
  }
}
function show(title, body) {
  modal.innerHTML =
    '<div class="flex space"><h2>' +
    title +
    "</h2>" +
    btn("x", "Close", "modal.close()") +
    "</div>" +
    body;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function pick(k) {
  let a = subset(k),
    opts = [...new Set(a.map((s) => s[k]))].sort((a, b) =>
      label(k, a).localeCompare(label(k, b), lang),
    );
  show(
    filters()[k],
    btn("", titles()[3], "choose('" + k + "',null)", "item", titles()[3]) +
      opts
        .map((v) =>
          btn(
            "",
            label(k, v),
            "choose('" + k + "','" + v + "')",
            "item " + (filter[k] === v ? "accent" : ""),
            (k === "c" ? flag(v) : "") +
              label(k, v) +
              "<small>" +
              a.filter((s) => s[k] === v).length +
              "</small>",
          ),
        )
        .join(""),
  );
}
function choose(k, v) {
  modal.close();
  if (v === null) delete filter[k];
  else filter[k] = v;
  sort = 0;
  document.body.classList.remove("wide");
  render();
  $("#results").scrollTop = 0;
  if (k === "c" && v) focusMap(v);
  else draw();
  $("main").scrollTop = $("#sky").offsetHeight;
}
function sortMenu() {
  show(
    t("Browse", "Parcourir", "تصفح"),
    titles()
      .map((n, i) =>
        btn(
          "",
          n,
          "sort=" +
            i +
            ';modal.close();rows();draw();$("#results").scrollTop=0'.replaceAll(
              '"',
              "'",
            ),
          "item",
          n,
        ),
      )
      .join(""),
  );
}

function dismissPlayer() {
  ++attempt;
  cancelRun();
  xLeave();
  Q.track = null;
  busy = false;
  failed = false;
  until = 0;
  releaseLive();
  if ("mediaSession" in navigator) navigator.mediaSession.metadata = null;
  player();
  rows();
}
function syncFooter() {
  const el = $("footer"),
    section = X.open
      ? "x" + X.tab
      : Q.open
        ? "q"
        : L.open
          ? "l" + L.tab
          : P.open
            ? "p"
            : D.open
              ? "d"
              : "r" + page;
  const active = busy || !audio.paused || !!L.run;
  if (active) el.dataset.session = section;
  const visible =
    active ||
    (el.dataset.session === section &&
      !!(Q.track || X.track || failed) &&
      !audio.ended);
  if (!visible) delete el.dataset.session;
  el.hidden = !visible;
  document.body.classList.toggle("noPlayer", !visible);
}
function player() {
  syncFooter();
  queueUI();
  xSync();
  if (D.open) dailySync();
  let s = current;
  syncQ();
  $("footer").innerHTML =
    '<div class="flex">' +
    (X.track
      ? xFooter()
      : qMode()
        ? qFooter()
        : link(s, true) +
          heart(s) +
          (failed
            ? btn("refresh-cw", "Retry", "tune(" + s.id + ")", "accent")
            : '<b class="live">' +
              (busy ? "•••" : t("● LIVE", "● DIRECT", "● مباشر")) +
              "</b>") +
          '</div><div class="flex transport">' +
          btn("skip-back", "Previous", "step(-1)") +
          action(s, "circle primary")) +
    btn("skip-forward", "Next", "step(1)") +
    '</div><div class="flex controls">' +
    btn(
      audio.muted || !audio.volume ? "volume-x" : "volume-2",
      "Mute",
      "audio.muted=!audio.muted;player()",
    ) +
    '<input type="range" aria-label="Volume" min="0" max="1" step=".01" value="' +
    (audio.muted ? 0 : audio.volume) +
    '" oninput="audio.muted=false;audio.volume=+this.value;store(\'vol\',audio.volume)" onchange="player()"><i class="divider"></i>' +
    btn(
      "timer",
      timerTitle(),
      "timerMenu()",
      until ? "accent" : "",
      until ? Math.ceil((until - Date.now()) / 60000) + "m" : "",
    ) +
    (X.track
      ? xSave(X.track)
      : qMode()
        ? qWhole(Q.track?.rec ?? Q.rec, Q.track?.c ?? Q.c)
          ? ""
          : btn(
              "repeat",
              repeatTitle(),
              "qRepeat()",
              Q.track && Q.track.times !== 1 ? "accent" : "",
            )
        : btn("share-2", "Share", "share(" + s.id + ")")) +
    "</div>" +
    btn(
      "x",
      t("Stop and close player", "Arrêter et fermer", "إيقاف وإغلاق المشغل"),
      "dismissPlayer()",
      "stopPlayer",
    );
}
function step(d) {
  if (X.track) return xStep(d);
  if (L.run) return runMove(d);
  if (qMode()) return qStep(d);
  let a = ordered().filter((s) => s.url);
  if (!a.length) a = stations.filter((s) => s.url && !health[s.id]?.hidden);
  if (!a.length) return;
  let i = a.indexOf(current);
  tune(a[i < 0 ? 0 : (i + d + a.length) % a.length].id, true);
}
let hls;
function releaseLive() {
  clearInterval(Q.ticker);
  if (hls) {
    hls.destroy();
    hls = null;
  }
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
}
function attachLive(s, token) {
  if (
    !s.url.endsWith(".m3u8") ||
    audio.canPlayType("application/vnd.apple.mpegurl")
  ) {
    audio.src = s.url;
    return;
  }
  if (!window.Hls?.isSupported()) throw Error("HLS not supported");
  const session = (hls = new Hls({ maxBufferLength: 18, backBufferLength: 0 }));
  session.on(Hls.Events.ERROR, (_, data) => {
    if (data.fatal && session === hls && token === attempt) {
      releaseLive();
      errorState();
    }
  });
  session.loadSource(s.url);
  session.attachMedia(audio);
}
let attempt = 0,
  retried = false;
async function tune(id, force = false, inRoutine = false) {
  if (L.run && !inRoutine) {
    if (!Q.track && current.id === id && !force) return runPause();
    cancelRun();
  }
  const token = ++attempt,
    s = find(id);
  if (!s?.url) return;
  if (playing(s) && !force) {
    releaseLive();
    busy = false;
    player();
    rows();
    return;
  }
  xLeave();
  Q.track = null;
  current = s;
  busy = true;
  failed = false;
  retried = false;
  releaseLive();
  player();
  rows();
  try {
    attachLive(s, token);
    await audio.play();
  } catch {
    if (token === attempt && !retried && !failed) errorState();
  }
}
function errorState() {
  if (X.track) {
    busy = false;
    failed = true;
    player();
    toast(
      t(
        "Audio unavailable. Try the source link.",
        "Audio indisponible. Essayez la source.",
        "التسجيل غير متاح. جرّب رابط المصدر.",
      ),
    );
    return;
  }
  if (Q.track) return qError();
  if (current.fallback && !retried) {
    retried = true;
    const token = ++attempt;
    audio.src = current.fallback;
    audio.play().catch(() => {
      if (token === attempt) errorState();
    });
    return;
  }
  busy = false;
  failed = true;
  player();
  rows();
  toast(
    t(
      "Stream unavailable. Try another station.",
      "Flux indisponible. Essayez une autre radio.",
      "البث غير متاح. جرب محطة أخرى.",
    ),
  );
}
audio.volume = read("vol", 0.75);
audio.onplaying = () => {
  busy = false;
  failed = false;
  if (X.track) {
    if ("mediaSession" in navigator)
      navigator.mediaSession.metadata = new MediaMetadata({
        title: X.track.n,
        artist: xHost(X.track.i),
      });
    return player();
  }
  if (Q.track) return qStarted();
  store("last", current.id);
  recent = [current.id, ...recent.filter((i) => i !== current.id)].slice(0, 30);
  store("recent", recent);
  if (!audio.dataset.logged) {
    audio.dataset.logged = "1";
    counts[current.id] = (counts[current.id] || 0) + 1;
    store("plays",counts);
  }
  if ("mediaSession" in navigator)
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.n,
      artist: "UmmahWave",
      artwork: [{ src: "512.png", sizes: "512x512", type: "image/png" }],
    });
  player();
  rows();
};
audio.onloadstart = () => delete audio.dataset.logged;
audio.onpause = () => {
  if (!busy) {
    player();
    rows();
  }
};
audio.onerror = () => {
  if (audio.error) errorState();
};
audio.onended = () => (X.track ? xFinish() : Q.track ? qEnded() : errorState());
if ("mediaSession" in navigator)
  for (let d of [-1, 1])
    navigator.mediaSession.setActionHandler(
      d === 1 ? "nexttrack" : "previoustrack",
      () => step(d),
    );
function toast(msg) {
  $("#toast").textContent = msg;
  clearTimeout(notice);
  notice = setTimeout(() => ($("#toast").textContent = ""), 4000);
}
const timerTitle = () => t("Sleep timer", "Minuterie", "مؤقت النوم");
function timerMenu() {
  show(
    timerTitle(),
    [0, 5, 10, 15, 30, 45, 60, 90]
      .map((n) =>
        btn(
          "timer",
          n,
          "until=" +
            (n ? "Date.now()+" + n * 60000 : "0") +
            ";modal.close();player()",
          "item",
          n ? n + " min" : t("Off", "Désactivé", "إيقاف"),
        ),
      )
      .join(""),
  );
}
setInterval(() => {
  if (until) {
    if (until <= Date.now()) {
      until = 0;
      xCloseEmbed();
      cancelRun();
      ++attempt;
      releaseLive();
      busy = false;
      rows();
      player();
    } else if (Math.ceil((until - Date.now()) / 60000) !== L.timerMinutes) {
      L.timerMinutes = Math.ceil((until - Date.now()) / 60000);
      player();
    }
  }
}, 1000);
function share(id) {
  let url = location.origin + location.pathname + "#station/" + Number(id);
  show(
    t("Share", "Partager", "مشاركة"),
    '<input readonly style="width:100%" value="' +
      url +
      '" onclick="this.select()">' +
      btn(
        "copy",
        "Copy",
        "copyLink()",
        "btn",
        t("Copy link", "Copier le lien", "نسخ الرابط"),
      ) +
      '<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=' +
      encodeURIComponent(find(id).n + " " + url) +
      '">WhatsApp</a>',
  );
}
async function copyLink() {
  let input = $("dialog input");
  input.select();
  try {
    await navigator.clipboard.writeText(input.value);
    modal.close();
    toast(t("Link copied", "Lien copié", "تم النسخ"));
  } catch {
    document.execCommand("copy");
  }
}
function route() {
  if (location.hash === "#discover" || location.hash.startsWith("#discover/"))
    return openDiscover(location.hash.split("/")[1]);
  if (X.open) {
    closeDiscover(false);
    render();
  }
  if (location.hash === "#library" || location.hash.startsWith("#library/"))
    return openLib(location.hash.split("/")[1]);
  if (L.open) {
    closeLib(false);
    render();
  }
  if (location.hash === "#daily") return openDaily();
  if (D.open) {
    closeDaily(false);
    render();
  }
  if (location.hash === "#prayer") return openPrayer();
  if (P.open) {
    closePrayer(false);
    render();
  }
  if (location.hash.startsWith("#quran/")) return qRoute();
  if (Q.open) {
    closeQ(false);
    render();
  }
  const s = find(location.hash.split("/")[1]);
  if (!s) {
    modal.close();
    return;
  }
  document.title = s.n + " · UmmahWave";
  show(
    s.n,
    '<div class="flex">' +
      cover(s) +
      category(s.k) +
      " · " +
      language(s.l) +
      heart(s) +
      "</div><p>" +
      (s.localUrl && s.url
        ? country(s.c) +
          " · " +
          t(
            "Local preview. Public embedding permission is unconfirmed.",
            "Écoute locale. Autorisation de diffusion publique non confirmée.",
            "معاينة محلية. لم يتأكد إذن التضمين العام.",
          )
        : s.k === "Holy Mosques"
          ? t(
              "Live audio from MP3Quran TV. Uses video bandwidth.",
              "Son en direct de MP3Quran TV. Consomme la bande passante vidéo.",
              "صوت مباشر من تلفزيون مكتبة القرآن. يستهلك بيانات الفيديو.",
            )
          : s.url
            ? s.k === "Translation" || s.l === "fil"
              ? t(
                  "MP3Quran language channel. The map shows a listening region, not the studio.",
                  "Chaîne linguistique MP3Quran. La carte indique une région d’écoute.",
                  "قناة لغوية من مكتبة القرآن. الخريطة تعرض منطقة استماع.",
                )
              : s.id === 109082
                ? t(
                    "Saudi Quran broadcast via MP3Quran.",
                    "Radio du Coran saoudienne via MP3Quran.",
                    "إذاعة القرآن الكريم السعودية.",
                  )
                : t(
                    "MP3Quran channel · ",
                    "Chaîne MP3Quran · ",
                    "قناة من مكتبة القرآن · ",
                  ) +
                  (s.c
                    ? t(
                        "Reciter origin",
                        "Origine du récitateur",
                        "بلد القارئ",
                      ) +
                      " · " +
                      country(s.c)
                    : category(s.k))
            : country(s.c) +
              " · " +
              t(
                "Opens an external player.",
                "Lecteur externe.",
                "يفتح مشغلاً خارجياً.",
              )) +
      "</p>" +
      (s.url
        ? btn(
            playing(s) ? "pause" : "play",
            s.n,
            "modal.close();tune(" + s.id + ")",
            "btn primary",
            playing(s) ? "Pause" : t("Listen live", "Écouter", "استمع مباشرة"),
          )
        : "") +
      '<a class="btn" target="_blank" rel="noopener" href="' +
      s.site +
      '">' +
      ico("external-link") +
      t("Official website", "Site officiel", "الموقع الرسمي") +
      "</a>" +
      btn(
        "share-2",
        "Share",
        "share(" + s.id + ")",
        "btn",
        t("Share", "Partager", "مشاركة"),
      ) +
      btn("flag", "Report", "feedbackForm(2," + s.id + ")", "btn", forms()[2]),
  );
}
window.onhashchange = route;
modal.onclose = () => {
  if (Q.open || P.open || D.open || L.open || X.open) return;
  if (location.hash)
    history.replaceState(null, "", location.pathname + location.search);
  document.title = "UmmahWave · Islamic Radio";
};
modal.onclick = (e) => {
  if (
    (e.target === modal && e.clientX < modal.getBoundingClientRect().left) ||
    (e.target === modal && e.clientX > modal.getBoundingClientRect().right)
  )
    modal.close();
};
const forms = () => [
  t("Contact us", "Contact", "اتصل بنا"),
  t("Submit a station", "Proposer une radio", "اقترح محطة"),
  t("Report a problem", "Signaler un problème", "الإبلاغ عن مشكلة"),
];
function menu() {
  show(
    "UmmahWave",
    (L.open || X.open
      ? btn("history", pages()[2], "modal.close();home(2)", "item", pages()[2])
      : D.open
        ? btn(
            "book-open",
            qSourcesTitle(),
            "dailySources()",
            "item",
            qSourcesTitle(),
          )
        : P.open
          ? btn(
              "settings-2",
              pSettingsName(),
              "pSettings()",
              "item",
              pSettingsName(),
            )
          : Q.open
            ? btn(
                "book-open",
                qSourcesTitle(),
                "qSources()",
                "item",
                qSourcesTitle(),
              )
            : btn(
                "sliders-horizontal",
                filters().k,
                "pick('k')",
                "item",
                filters().k,
              )) +
      btn("timer", timerTitle(), "timerMenu()", "item", timerTitle()) +
      `<a class="item" href="https://play.google.com/store/apps/details?id=com.ummahwave.android" target="_blank" rel="noopener">Google Play · ${t("Closed testing","Test fermé","اختبار مغلق")}</a><a class="item" href="privacy" target="_blank" rel="noopener">${t("Privacy policy","Confidentialité","سياسة الخصوصية")}</a><a class="item" href="Notices.txt" target="_blank">Licenses</a><a class="item" href="Quran-Sources.txt" target="_blank">Quran sources</a>` +
      forms()
        .slice(0, 2)
        .map((n, i) =>
          btn(i ? "radio" : "mail", n, "feedbackForm(" + i + ")", "item", n),
        )
        .join("") +
      btn(
        "download",
        "Install",
        "installApp()",
        "item",
        t("Install app", "Installer", "تثبيت التطبيق"),
      ) +
      "<p>" +
      t(
        "Pins show broadcasters, reciters’ countries or language audiences. Arrows open external stations. Play counts are local to this browser.",
        "Les repères indiquent les radios, les origines des récitateurs ou les publics linguistiques. Les flèches ouvrent les sites externes.",
        "تشير النقاط إلى بلدان المقرئين أو الإذاعات أو مناطق الاستماع حسب اللغة. الأسهم تفتح المواقع الخارجية.",
      ) +
      '</p><a href="https://www.mp3quran.net/eng/radios" target="_blank">MP3Quran ↗</a>',
  );
}
function feedbackForm(i, id = 0) {
  show(
    forms()[i],
    '<form onsubmit="submitForm(event,' +
      i +
      "," +
      id +
      ')">' +
      (id ? find(id).n : "") +
      '<input type="email" name="email" placeholder="Email"><textarea name="message" required maxlength="2000" placeholder="' +
      (i === 1
        ? t(
            "Station name, website and stream URL",
            "Nom, site et flux",
            "اسم المحطة والموقع ورابط البث",
          )
        : t("Message", "Message", "رسالة")) +
      '"></textarea><button class="btn primary">' +
      ico("send") +
      t("Open email", "Ouvrir le courriel", "فتح البريد") +
      "</button><small></small></form>",
  );
}
function submitForm(e,i,id){
  e.preventDefault();
  const body=Array.from(new FormData(e.target),([key,value])=>key+' = '+value).join('\n');
  const subject='UmmahWave · '+(forms()[i]||'Recommendation')+(id?' · '+find(id).n:'');
  location.href='mailto:ummahwavesupport@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  e.target.querySelector('small').textContent='ummahwavesupport@gmail.com';
}
window.onbeforeinstallprompt = (e) => {
  e.preventDefault();
  install = e;
};
function installApp() {
  if (install) {
    install.prompt();
    install = null;
    modal.close();
  } else
    show(
      "UmmahWave",
      t(
        "Use Install app or Add to Home Screen in your browser menu.",
        "Choisissez Ajouter à l’écran d’accueil dans le menu du navigateur.",
        "اختر إضافة إلى الشاشة الرئيسية من قائمة المتصفح.",
      ),
    );
}
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("sw.js").catch(() => {});
render();
route();
function changeLocale(v) {
  lang = v;
  store("lang", v);
  render();
  draw();
}
