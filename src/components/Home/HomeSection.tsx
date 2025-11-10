import { useEffect } from "react";

import Article from "../common/Article/Article";
import { getHomeArticles } from "../../store/ducks/home/homeThunk";
import { useAppDispatch, useAppSelector } from "../../store/Hooks";
import ExtraLoadingCircle from "./StyledExtraLoadingCircle";

const HomeSection = () => {
    const { articles, isLoading, isExtraArticleLoading } = useAppSelector(
        (state) => state.home,
    );
    const dispatch = useAppDispatch();

    useEffect(() => {
        const fetchData = async () => {
            await dispatch( getHomeArticles() );
        };
        fetchData();
    }, [dispatch]);
    return (
        <section>
            {isLoading ||
                articles.map(( article, index ) => (
                    <Article
                        key={ article.postId }
                        article={ article }
                        isObserving={ articles.length - 4 === index }
                    />
                ))}
            { isExtraArticleLoading && <ExtraLoadingCircle /> }
        </section>
    );
}

export default HomeSection;
